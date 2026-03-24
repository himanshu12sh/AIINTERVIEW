"use client";

import { motion, Variants } from "framer-motion";
import { FaBrain, FaFilePdf, FaChartLine, FaUserTie } from "react-icons/fa";

const advanced = [
  {
    img: "/one.jpg",
    icon: FaBrain,
    title: "AI Answer Evaluation",
    desc: "Get detailed scoring on communication, accuracy & confidence with real-time feedback.",
    color: "from-violet-500 to-purple-600",
    iconBg: "bg-violet-50",
    iconColor: "text-violet-500",
    tag: "Powered by GPT",
    gradient: "from-violet-50/50 to-purple-50/30",
  },
  {
    img: "/two.jpg",
    icon: FaUserTie,
    title: "Resume-Based Interviews",
    desc: "Personalized interviews that adapt to your unique experience, skills & career goals.",
    color: "from-emerald-400 to-teal-500",
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-500",
    tag: "Personalized",
    gradient: "from-emerald-50/50 to-teal-50/30",
  },
  {
    img: "/three.jpg",
    icon: FaFilePdf,
    title: "Download Reports",
    desc: "Export comprehensive performance reports as polished, shareable PDF documents.",
    color: "from-orange-400 to-rose-500",
    iconBg: "bg-orange-50",
    iconColor: "text-orange-500",
    tag: "PDF Export",
    gradient: "from-orange-50/50 to-rose-50/30",
  },
  {
    img: "/four.jpg",
    icon: FaChartLine,
    title: "Analytics Dashboard",
    desc: "Visualize your progress with interactive charts and actionable performance insights.",
    color: "from-blue-400 to-indigo-500",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-500",
    tag: "Live Insights",
    gradient: "from-blue-50/50 to-indigo-50/30",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.23, 1, 0.32, 1] },
  },
};

export default function AdvancedSection() {
  return (
    <div className="relative flex flex-col items-center justify-center  px-6">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-200/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-emerald-100/20 to-teal-100/20 rounded-full blur-3xl" />
      </div>

      {/* Heading */}
      <motion.div
        className="text-center  relative z-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <motion.span
          className="inline-block text-xs font-semibold tracking-wider text-emerald-600 uppercase mb-4 bg-white/60 backdrop-blur-sm px-4 py-1.5 rounded-full border border-emerald-100 shadow-sm mt-4"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
          ✨ What's Inside
        </motion.span>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mt-2 tracking-tight">
          Advanced AI{" "}
          <span className="text-emerald-500   bg-clip-text ">
            Capabilities
          </span>
        </h2>
        <p className="text-gray-500 mt-4 text-lg max-w-lg mx-auto">
          Everything you need to ace your next interview — powered by cutting-edge AI.
        </p>
      </motion.div>

      <motion.div
        className="grid grid-cols-2 gap-6 py-20 max-w-3xl  relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {advanced.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group relative flex bg-white rounded-2xl border-2 border-gray-100 hover:border-purple-400 hover:shadow-lg hover:shadow-purple-100 transition-all duration-300 overflow-hidden backdrop-blur-sm bg-white/90"
              style={{ height: "160px" }}
            >
              {/* Gradient left accent bar with animation */}
              <motion.div
                className={`w-1.5 shrink-0 bg-gradient-to-b ${item.color}`}
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              />

              <div
                className="shrink-0 overflow-hidden relative"
                style={{ width: "140px", height: "160px" }}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10`} />
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
              </div>

              {/* Content */}
              <div className="flex flex-col justify-center px-5 py-4 flex-1 min-w-0">
                {/* icon + tag */}
                <div className="flex items-center gap-2.5 mb-2.5">
                  <motion.div
                    className={`w-8 h-8 flex items-center justify-center rounded-xl ${item.iconBg} shrink-0`}
                    whileHover={{ scale: 1.05, rotate: 3 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <Icon className={`text-sm ${item.iconColor}`} />
                  </motion.div>
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${item.iconBg} ${item.iconColor} tracking-wide`}>
                    {item.tag}
                  </span>
                </div>

                <h3 className="font-bold text-gray-800 text-base leading-tight mb-1.5 truncate group-hover:text-gray-900 transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs text-gray-500 leading-relaxed line-clamp-2 group-hover:text-gray-600 transition-colors">
                  {item.desc}
                </p>

                <motion.div
                  className={`h-0.5 w-0 bg-gradient-to-r ${item.color} rounded-full mt-2.5`}
                  whileHover={{ width: "30%" }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </motion.div>
          );
        })}
      </motion.div>

    
    </div>
  );
}