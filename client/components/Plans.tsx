"use client";

import { API_ENDPOINTS } from "@/utils/config";
import axios from "axios";
import { motion } from "framer-motion";
import { useState } from "react";
import { FaCheck, FaStar, FaRocket, FaCrown } from "react-icons/fa";

interface Feature {
  name: string;
  included: boolean;
  limit?: string;
}

interface Plan {
  id: string;
  name: string;
  badge?: string;
  price: number;
  currency: string;
  credits: number;
  description: string;
  features: Feature[];
  popular?: boolean;
  icon?: any;
  buttonText: string;
  buttonVariant: "primary" | "secondary" | "outline";
}

const pricingPlans: Plan[] = [
  {
    id: "free",
    name: "Free",
    price: 0,
    currency: "USD",
    credits: 0,
    description: "Perfect for trying out the platform",
    icon: FaStar,
    buttonText: "Current Plan",
    buttonVariant: "outline",
    features: [
      { name: "AI-Powered Interviews", included: true, limit: "3 interviews" },
      { name: "Basic Question Bank", included: true, limit: "50+ questions" },
      { name: "Interview Duration", included: true, limit: "Up to 15 mins" },
      { name: "Basic Performance Analytics", included: true },
    ],
  },
  {
    id: "basic",
    name: "Basic",
    price: 29,
    currency: "USD",
    credits: 100,
    description: "Great for serious job seekers",
    icon: FaRocket,
    buttonText: "Upgrade to Basic",
    buttonVariant: "secondary",
    features: [
      { name: "AI-Powered Interviews", included: true, limit: "15 interviews/month" },
      { name: "Premium Question Bank", included: true, limit: "200+ questions" },
      { name: "Interview Duration", included: true, limit: "Up to 30 mins" },
      { name: "Advanced Performance Analytics", included: true },
    ],
  },
  {
    id: "premium",
    name: "Premium",
    badge: "Most Popular",
    price: 79,
    currency: "INR",
    credits: 500,
    description: "For professionals who want the best",
    icon: FaCrown,
    popular: true,
    buttonText: "Upgrade to Premium",
    buttonVariant: "primary",
    features: [
      { name: "AI-Powered Interviews", included: true, limit: "Unlimited" },
      { name: "Complete Question Bank", included: true, limit: "500+ questions" },
      { name: "Interview Duration", included: true, limit: "Up to 60 mins" },
      { name: "Advanced Performance Analytics", included: true, limit: "Full insights" },
    ],
  },
];

interface PlansProps {
  onSelectPlan?: (planId: string) => void;
}

declare global {
  interface Window {
    Razorpay: any;
  }
}

const loadRazorpayScript = (): Promise<boolean> =>
  new Promise((resolve) => {
    if (document.getElementById("razorpay-sdk")) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.id = "razorpay-sdk";
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

const Plans = ({ onSelectPlan }: PlansProps) => {
  const [selectedPlan, setSelectedPlan] = useState<string>("free");
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingPlanId, setLoadingPlanId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSelectPlan = (planId: string) => {
    if (planId === "free" && selectedPlan !== "free") {
      return;
    }
    setSelectedPlan(planId);
    onSelectPlan?.(planId);
  };

  const getButtonStyles = (variant: string, planId: string) => {
    if (selectedPlan === planId) {
      if (planId === "free") {
        return "bg-gray-100 text-gray-500 cursor-default border border-gray-200";
      }
      return "bg-emerald-500 text-white shadow-md cursor-default";
    }

    if (planId === "free" && selectedPlan !== "free") {
      return "bg-gray-100 text-gray-300 cursor-not-allowed border border-gray-200";
    }

    switch (variant) {
      case "primary":
        return "bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:shadow-lg";
      case "secondary":
        return "bg-gray-800 text-white hover:bg-gray-900";
      case "outline":
        return "border-2 border-gray-300 text-gray-700 hover:border-emerald-500 hover:text-emerald-500";
      default:
        return "bg-gray-100 text-gray-700 hover:bg-gray-200";
    }
  };

  const handlePayment = async (plan: Plan) => {
    setErrorMsg(null);
    setSuccessMsg(null);

    if (plan.price === 0) {
      handleSelectPlan(plan.id);
      return;
    }

    try {
      setLoading(true);
      setLoadingPlanId(plan.id);

      // Check if user is logged in
      const token = localStorage.getItem("token");
      if (!token) {
        setErrorMsg("Please login to purchase a plan.");
        setLoading(false);
        setLoadingPlanId(null);
        return;
      }

      // Get Razorpay key from environment variable
      const razorpayKeyId = process.env.NEXT_PUBLIC_RAZORPAY_API_KEY;
      console.log("Razorpay Key from env:", razorpayKeyId);
      
      console.log("Razorpay Key from env:", razorpayKeyId);

      if (!razorpayKeyId) {
        console.error("Razorpay key is not configured in frontend env");
        setErrorMsg("Razorpay key is not configured. Please check your .env.local file.");
        setLoading(false);
        setLoadingPlanId(null);
        return;
      }

      // Load Razorpay script
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        setErrorMsg("Failed to load the payment gateway. Check your connection and try again.");
        setLoading(false);
        setLoadingPlanId(null);
        return;
      }


      const { data } = await axios.post(
        API_ENDPOINTS.CREATE_PAYMENT_ORDER,
        {
          planId: plan.id,
          amount: plan.price,
          credits: plan.credits,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      console.log("Order creation response:", data);

      if (!data?.success || !data?.order) {
        setErrorMsg(data?.message || "Could not start the payment. Please try again.");
        setLoading(false);
        setLoadingPlanId(null);
        return;
      }

      const order = data.order;

      const options = {
        key: razorpayKeyId,
        amount: order.amount,
        currency:  "INR",
        name: "Interview IQ",
        description: `${plan.name} - ${plan.credits} Credits`,
        order_id: order.id,
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          try {
            console.log("Payment successful, verifying...", response);

            const verifyRes = await axios.post(
              API_ENDPOINTS.VERIFY_PAYMENT,
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              },
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                  'Content-Type': 'application/json',
                },
              }
            );

            if (verifyRes.data?.success) {
              setSelectedPlan(plan.id);
              setSuccessMsg(`Payment successful! ${plan.credits} credits added to your account.`);
              onSelectPlan?.(plan.id);

              if (verifyRes.data?.user) {
                const existingUser = localStorage.getItem("user");
                if (existingUser) {
                  const userData = JSON.parse(existingUser);
                  userData.user = verifyRes.data.user;
                  localStorage.setItem("user", JSON.stringify(userData));
                }
              }
            } else {
              setErrorMsg(
                verifyRes.data?.message || "We couldn't verify your payment. If you were charged, please contact support."
              );
            }
          } catch (err: any) {
            console.error("Verification error:", err);
            if (err.response?.status === 401) {
              setErrorMsg("Your session has expired. Please login again.");
            } else {
              setErrorMsg(
                err.response?.data?.message || "We couldn't verify your payment. If you were charged, please contact support."
              );
            }
          } finally {
            setLoading(false);
            setLoadingPlanId(null);
          }
        },
        modal: {
          ondismiss: () => {
            console.log("Payment modal dismissed");
            setLoading(false);
            setLoadingPlanId(null);
            setErrorMsg("Payment was cancelled. You can try again whenever you're ready.");
          },
        },
        prefill: {
          name: data.user?.name || "",
          email: data.user?.email || "",
        },
        theme: {
          color: "#10b981",
        },
      };

      console.log("Razorpay options:", options);

      const rzp = new window.Razorpay(options);

      rzp.on("payment.failed", (response: any) => {
        console.error("Payment failed:", response.error);
        setErrorMsg(`Payment failed: ${response.error?.description || "Please try again."}`);
        setLoading(false);
        setLoadingPlanId(null);
      });

      rzp.open();
    } catch (error: any) {
      console.error("Error initiating payment:", error);
      if (error.response?.status === 401) {
        setErrorMsg("Your session has expired. Please login again to continue.");
      } else {
        setErrorMsg(error.response?.data?.message || "Something went wrong while starting the payment.");
      }
      setLoading(false);
      setLoadingPlanId(null);
    }
  };

  const getButtonText = (plan: Plan) => {
    if (loadingPlanId === plan.id) return "Processing...";
    if (selectedPlan === plan.id) return "Current Plan";
    return plan.buttonText;
  };

  const isButtonDisabled = (planId: string) => {
    if (loading) return true;
    return planId === "free" && selectedPlan !== "free";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-gray-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Choose Your{" "}
            <span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
              Perfect Plan
            </span>
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Start with our free plan and upgrade as you need more features.
          </p>
        </motion.div>

        {errorMsg && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto mb-8 rounded-lg border border-red-200 bg-red-50 text-red-600 text-sm px-4 py-3 text-center"
          >
            {errorMsg}
          </motion.div>
        )}

        {successMsg && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto mb-8 rounded-lg border border-green-200 bg-green-50 text-green-600 text-sm px-4 py-3 text-center"
          >
            ✅ {successMsg}
          </motion.div>
        )}

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pricingPlans.map((plan, index) => {
            const Icon = plan.icon;
            const isSelected = selectedPlan === plan.id;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl ${
                  plan.popular ? "ring-2 ring-emerald-500 scale-105 md:scale-105 z-10" : ""
                } ${isSelected ? "ring-2 ring-emerald-500" : ""}`}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-1 text-sm font-medium rounded-bl-lg">
                    Most Popular
                  </div>
                )}

                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        isSelected ? "bg-emerald-500" : "bg-emerald-100"
                      }`}
                    >
                      {Icon && (
                        <Icon
                          className={`text-xl ${isSelected ? "text-white" : "text-emerald-500"}`}
                        />
                      )}
                    </div>
                    {plan.badge && !isSelected && (
                      <span className="text-xs text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                        {plan.badge}
                      </span>
                    )}
                    {isSelected && (
                      <span className="text-xs text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                        Active Plan
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{plan.name}</h3>
                  <p className="text-gray-500 text-sm mb-4">{plan.description}</p>

                  <div className="mb-6">
                    {plan.price === 0 ? (
                      <div className="text-3xl font-bold text-gray-800">Free</div>
                    ) : (
                      <div>
                        <span className="text-4xl font-bold text-gray-800">
                          {plan.currency === "INR" ? "₹" : "$"}
                          {plan.price}
                        </span>
                        <span className="text-gray-500 ml-1">/month</span>
                      </div>
                    )}
                  </div>

                  {plan.credits > 0 && (
                    <div className="mb-4 p-3 bg-emerald-50 rounded-lg">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Credits included:</span>
                        <span className="text-sm font-semibold text-emerald-600">
                          {plan.credits} credits
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="space-y-3 mb-6">
                    {plan.features.slice(0, 8).map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <FaCheck
                          className={`text-sm mt-0.5 ${
                            feature.included ? "text-emerald-500" : "text-gray-300"
                          }`}
                        />
                        <span
                          className={`text-sm ${
                            feature.included ? "text-gray-600" : "text-gray-400"
                          }`}
                        >
                          {feature.name}
                          {feature.limit && (
                            <span className="text-xs text-gray-400 ml-1">({feature.limit})</span>
                          )}
                        </span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => handlePayment(plan)}
                    disabled={isButtonDisabled(plan.id)}
                    className={`w-full py-3 rounded-xl font-semibold transition-all ${getButtonStyles(
                      plan.buttonVariant,
                      plan.id
                    )} disabled:cursor-not-allowed`}
                  >
                    {getButtonText(plan)}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-gray-500 text-sm">
            All paid plans include a 14-day money-back guarantee. No questions asked.
          </p>
          <p className="text-gray-400 text-xs mt-2">* Cancel anytime. No hidden fees.</p>
        </motion.div>
      </div>
    </div>
  );
};

export default Plans;