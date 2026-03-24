"use client";

import Navbar from "@/components/Navbar";
import { WiStars } from "react-icons/wi";
import { motion, Variants } from "framer-motion";
import { useSelector } from "react-redux";
import { useState } from "react";
import { BsArrowRight } from "react-icons/bs";
import { MdHistory } from "react-icons/md";
import { FiZap } from "react-icons/fi";
import Auth from "./auth/page";

import FeaturesSection from "@/components/FeatureSection";
import { FaSignal } from "react-icons/fa";
import AdvancedSection from "@/components/AdvancedSection";
import Footer from "@/components/Footer";
import { useRouter } from "next/navigation"; // Changed from "next/router" to "next/navigation"

const advanced = [
  {
    img: "/one.jpg",
    icon: FaSignal,
    title: "AI Answer Evaluation",
    desc: "Scores communication , Technical accuracy and confidence",
  },
  {
    img: "/two.jpg",
    icon: FaSignal,
    title: "Resume Based Interview",
    desc: "Scores communication , Technical accuracy and confidence",
  },
  {
    img: "/three.jpg",
    icon: FaSignal,
    title: "Download PDF Report",
    desc: "Scores communication , Technical accuracy and confidence",
  },
  {
    img: "/four.jpg",
    icon: FaSignal,
    title: "History and Analytics",
    desc: "Scores communication , Technical accuracy and confidence",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Home() {
  const router = useRouter();
  const user = useSelector((state: any) => state.user);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleProtectedAction = (action: string) => {
    if (!user) {
      setShowAuthModal(true);
    } else {
      // Navigate based on action
      if (action === "interview") {
        router.push("/interview");
      } else if (action === "history") {
        router.push("/history");
      }
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-[#dff6ff] via-[#f8fbff] to-[#eef2ff] overflow-hidden relative">
      <div className="absolute top-20 -right-32 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-30 pointer-events-none" />
      <div className="absolute bottom-20 -left-32 w-96 h-96 bg-green-200 rounded-full blur-3xl opacity-25 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-100 rounded-full blur-3xl opacity-20 pointer-events-none" />

      <Navbar />

      <motion.div
        className="flex-1 flex flex-col justify-center items-center text-center px-6 md:px-16 lg:px-28 py-16 max-w-7xl mx-auto w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="mb-6">
          <div className="inline-flex gap-2 items-center bg-white/70 backdrop-blur-sm border border-green-200 rounded-full px-4 py-2 shadow-sm">
            <WiStars size={22} className="text-yellow-500" />
            <p className="text-sm font-medium text-gray-500">
              AI Powered Smart Interview Platform
            </p>
            <FiZap size={14} className="text-green-500" />
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="mb-6">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight tracking-tight">
            Practice Interviews
            <br />
            <span className="relative inline-block mt-2">
              <span className="relative z-10 bg-gradient-to-r from-emerald-500 to-teal-400 bg-clip-text text-transparent">
                With AI
              </span>
              <motion.span
                className="absolute bottom-1 left-0 h-3 w-full bg-green-200 rounded-full -z-10 opacity-60"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.8, duration: 0.5, ease: "easeOut" }}
                style={{ transformOrigin: "left" }}
              />
            </span>
          </h1>
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="text-gray-500 text-lg md:text-xl max-w-xl mx-auto leading-relaxed mb-10"
        >
          Role-based mock interviews with smart follow-ups. Get instant AI
          feedback and boost your confidence before the real thing. 🚀
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-wrap gap-4 justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleProtectedAction("interview")}
            className="flex items-center gap-3 bg-black text-white px-7 py-3.5 rounded-2xl text-base font-semibold shadow-lg hover:bg-gray-900 transition-all duration-200"
          >
            Start Interview
            <BsArrowRight size={18} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleProtectedAction("history")}
            className="flex items-center gap-3 bg-white/80 backdrop-blur-sm text-gray-800 px-7 py-3.5 rounded-2xl text-base font-semibold shadow-md border border-gray-200 hover:bg-white transition-all duration-200"
          >
            <MdHistory size={20} className="text-gray-500" />
            View History
          </motion.button>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-4 flex flex-wrap gap-8 justify-center"
        >
          {[
            { value: "10K+", label: "Interviews Done" },
            { value: "95%", label: "Satisfaction Rate" },
            { value: "50+", label: "Job Roles Covered" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span className="text-2xl font-bold text-gray-900">
                {stat.value}
              </span>
              <span className="text-sm text-gray-400 mt-0.5">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <FeaturesSection />
      <AdvancedSection />
      <Footer />

      {showAuthModal && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
          onClick={() => setShowAuthModal(false)}
        >
          <div onClick={(e) => e.stopPropagation()}>
            <Auth isModel={true} onSuccess={() => setShowAuthModal(false)} />
          </div>
        </div>
      )}
    </div>
  );
}