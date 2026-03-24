"use client";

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
    description: "Perfect for trying out the platform",
    icon: FaStar,
    buttonText: "Current Plan",
    buttonVariant: "outline",
    features: [
      { name: "AI-Powered Interviews", included: true, limit: "3 interviews" },
      { name: "Basic Question Bank", included: true, limit: "50+ questions" },
      { name: "Interview Duration", included: true, limit: "Up to 15 mins" },
      { name: "Basic Performance Analytics", included: true },
      { name: "Resume Analysis", included: true, limit: "1 resume" },
      { name: "Voice Recognition", included: true, limit: "Basic" },
      { name: "Detailed Feedback", included: false },
      { name: "Custom Questions", included: false },
      { name: "Export Reports", included: false },
      { name: "Priority Support", included: false }
    ]
  },
  {
    id: "basic",
    name: "Basic",
    price: 29,
    currency: "USD",
    description: "Great for serious job seekers",
    icon: FaRocket,
    buttonText: "Upgrade to Basic",
    buttonVariant: "secondary",
    features: [
      { name: "AI-Powered Interviews", included: true, limit: "15 interviews/month" },
      { name: "Premium Question Bank", included: true, limit: "200+ questions" },
      { name: "Interview Duration", included: true, limit: "Up to 30 mins" },
      { name: "Advanced Performance Analytics", included: true },
      { name: "Resume Analysis", included: true, limit: "Unlimited" },
      { name: "Voice Recognition", included: true, limit: "Advanced" },
      { name: "Detailed Feedback", included: true },
      { name: "Custom Questions", included: false },
      { name: "Export Reports", included: true, limit: "PDF format" },
      { name: "Priority Support", included: false }
    ]
  },
  {
    id: "premium",
    name: "Premium",
    badge: "Most Popular",
    price: 79,
    currency: "USD",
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
      { name: "Resume Analysis", included: true, limit: "Unlimited" },
      { name: "Voice Recognition", included: true, limit: "Advanced + real-time" },
      { name: "Detailed Feedback", included: true },
      { name: "Custom Questions", included: true, limit: "Create your own" },
      { name: "Export Reports", included: true, limit: "PDF, Excel, CSV" },
      { name: "Priority Support", included: true, limit: "24/7" }
    ]
  }
];

interface PlansProps {
  onSelectPlan?: (planId: string) => void;
}

const Plans = ({ onSelectPlan }: PlansProps) => {
  const [selectedPlan, setSelectedPlan] = useState<string>("free");

  const handleSelectPlan = (planId: string) => {
    // Don't allow selecting free plan if another plan is selected
    if (planId === "free" && selectedPlan !== "free") {
      return;
    }
    setSelectedPlan(planId);
    if (onSelectPlan) {
      onSelectPlan(planId);
    }
  };

  const getButtonStyles = (variant: string, planId: string) => {
    // If this is the selected plan, show different style
    if (selectedPlan === planId) {
      if (planId === "free") {
        return "bg-gray-100 text-gray-500 cursor-default border border-gray-200";
      }
      return "bg-emerald-500 text-white shadow-md cursor-default";
    }
    
    // If trying to select free but already on another plan, disable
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

  const getButtonText = (plan: Plan) => {
    if (selectedPlan === plan.id) {
      if (plan.id === "free") return "Current Plan";
      if (plan.id === "basic") return "Current Plan";
      if (plan.id === "premium") return "Current Plan";
    }
    return plan.buttonText;
  };

  const isButtonDisabled = (planId: string) => {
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
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      isSelected ? "bg-emerald-500" : "bg-emerald-100"
                    }`}>
                      {Icon && <Icon className={`text-xl ${isSelected ? "text-white" : "text-emerald-500"}`} />}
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

                  {/* Price */}
                  <div className="mb-6">
                    {plan.price === 0 ? (
                      <div className="text-3xl font-bold text-gray-800">Free</div>
                    ) : (
                      <div>
                        <span className="text-4xl font-bold text-gray-800">
                          ${plan.price}
                        </span>
                        <span className="text-gray-500 ml-1">/month</span>
                      </div>
                    )}
                  </div>

                  {/* Features */}
                  <div className="space-y-3 mb-6">
                    {plan.features.slice(0, 8).map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <FaCheck className={`text-sm mt-0.5 ${feature.included ? "text-emerald-500" : "text-gray-300"}`} />
                        <span className={`text-sm ${feature.included ? "text-gray-600" : "text-gray-400"}`}>
                          {feature.name}
                          {feature.limit && (
                            <span className="text-xs text-gray-400 ml-1">({feature.limit})</span>
                          )}
                        </span>
                      </div>
                    ))}
                    {plan.features.length > 8 && (
                      <div className="text-xs text-gray-400 pt-2">
                        +{plan.features.length - 8} more features
                      </div>
                    )}
                  </div>

                  {/* Button */}
                  <button
                    onClick={() => handleSelectPlan(plan.id)}
                    disabled={isButtonDisabled(plan.id)}
                    className={`w-full py-3 rounded-xl font-semibold transition-all ${getButtonStyles(plan.buttonVariant, plan.id)} disabled:cursor-not-allowed`}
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
          <p className="text-gray-400 text-xs mt-2">
            * Cancel anytime. No hidden fees.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Plans;