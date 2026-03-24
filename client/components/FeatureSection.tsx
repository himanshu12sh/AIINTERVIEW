"use client";

import { motion,Variants  } from "framer-motion";
import { BsBriefcaseFill } from "react-icons/bs";
import { HiSparkles } from "react-icons/hi2";
import { RiLineChartFill } from "react-icons/ri";

const features = [
  {
    icon: BsBriefcaseFill,
    title: "Real Interview Experience",
    desc: "Practice with real-world interview questions and improve your confidence.",
    color: "from-violet-500 to-purple-600",
    bg: "bg-violet-50",
    border: "border-violet-100",
    iconColor: "text-violet-500",
    rotate: "-rotate-10",
    hoverRotate: "hover:rotate-0",
    origin: "origin-bottom-right",
  },
  {
    icon: HiSparkles,
    title: "AI Feedback",
    desc: "Get instant AI-powered feedback to improve your answers and performance.",
    color: "from-emerald-400 to-teal-500",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
    iconColor: "text-emerald-500",
    rotate: "rotate-0",
    hoverRotate: "hover:scale-105",
    origin: "origin-bottom",
  },
  {
    icon: RiLineChartFill,
    title: "Track Progress",
    desc: "Monitor your growth and see how your skills improve over time.",
    color: "from-orange-400 to-rose-500",
    bg: "bg-orange-50",
    border: "border-orange-100",
    iconColor: "text-orange-500",
    rotate: "rotate-10",
    hoverRotate: "hover:rotate-0",
    origin: "origin-bottom-left",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function FeaturesSection() {
  return (
    <motion.div
      className="flex justify-center items-end gap-6  px-4 "
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {features.map((item, index) => {
        const Icon = item.icon;

        return (
          <motion.div
            key={index}
            variants={cardVariants}
            whileHover={{ rotate: 0, scale: 1.06, y: -6 }}
            className={`
              relative p-6 w-60 rounded-2xl shadow-lg border cursor-default
              transition-all duration-300 ease-out
              ${item.bg} ${item.border} ${item.rotate} ${item.origin}
            `}
          >
            <div className={`absolute top-0 left-0 right-0 h-1 rounded-t-2xl bg-gradient-to-r ${item.color}`} />

            <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 bg-white shadow-sm`}>
              <Icon className={`text-xl ${item.iconColor}`} />
            </div>

            <h3 className="font-bold text-gray-900 text-base leading-snug mb-2">
              {item.title}
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
          </motion.div>
        );
      })}
    </motion.div>
  );
}