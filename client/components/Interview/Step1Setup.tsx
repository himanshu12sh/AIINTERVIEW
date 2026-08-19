"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  FaBriefcase,
  FaVoicemail,
  FaClock,
  FaLayerGroup,
  FaFileUpload,
  FaCheckCircle,
  FaBrain,
  FaRocket,
} from "react-icons/fa";
import { HiSparkles } from "react-icons/hi2";
import { BsArrowRight } from "react-icons/bs";
import { toast } from "sonner";
import axios from "axios";
import { API_ENDPOINTS } from "@/utils/config";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "@/redux/userSlice";

const features = [
  {
    icon: FaBriefcase,
    title: "Choose Your Role",
    desc: "Pick the job role you want to practice for",
    gradient: "from-blue-500 to-indigo-500",
    bgLight: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    icon: FaVoicemail,
    title: "Smart Voice Assistant",
    desc: "Fresher, mid-level or senior — we adapt",
    gradient: "from-purple-500 to-pink-500",
    bgLight: "bg-purple-50",
    iconColor: "text-purple-600",
  },
  {
    icon: FaClock,
    title: "Pick Interview Duration",
    desc: "5, 10 or 15 questions based on your time",
    gradient: "from-orange-500 to-red-500",
    bgLight: "bg-orange-50",
    iconColor: "text-orange-600",
  },
];

const Step1Setup = ({ onStart }: { onStart: (data: any) => void }) => {
  const dispatch = useDispatch();
  const userData = useSelector((state: any) => state.user.userData);
  const [role, setRole] = useState("");
  const [experience, setExperience] = useState("");
  const [type, setType] = useState("");
  const [loading, setLoading] = useState(false);
  const [projects, setProjects] = useState<string[]>([]);
  const [skills, setSkills] = useState<string[]>([]);
  const [resumeText, setResumeText] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzingDone, setAnalyzingDone] = useState(false);

  const handleResumeUpload = async () => {
    if (!resumeFile) {
      toast.error("Please select a resume file first!");
      return;
    }

    try {
      setAnalyzing(true);
      const formData = new FormData();
      formData.append("resume", resumeFile);

      const token = localStorage.getItem("token");

      const res = await axios.post(
        API_ENDPOINTS.RESUME_ANALYSIS, 
        formData, 
        {
          headers: { 
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`
          },
        }
      );

      const {
        role: extractedRole,
        experience: extractedExperience,
        skills: extractedSkills,
        projects: extractedProjects,
        resumeText: extractedResumeText,
      } = res.data;
      setSkills(extractedSkills || []);
      setProjects(extractedProjects || []);
      setResumeText(extractedResumeText || "");

      if (extractedRole) {
        setRole(extractedRole);
      }

      const hasTechnicalSkills = extractedSkills?.some((skill: string) =>
        [
          "react",
          "node",
          "python",
          "java",
          "javascript",
          "html",
          "css",
          "mongodb",
          "sql",
        ].some((tech) => skill.toLowerCase().includes(tech)),
      );

      if (hasTechnicalSkills) {
        setType("Technical");
      } else {
        setType("HR");
      }

      if (extractedExperience) {
        setExperience(extractedExperience);
      }

      setAnalyzingDone(true);
      toast.success(
        "Resume analyzed successfully! Fields have been auto-filled.",
      );
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message ||
          "Failed to analyze resume. Try again.",
      );
    } finally {
      setAnalyzing(false);
    }
  };

  const handleStart = async () => {
    try {
      const token = localStorage.getItem("token");
      
      const res = await axios.post(
        `${API_ENDPOINTS.CREATE_INTERVIEW}`,
        {
          role,
          experience,
          mode: type,
          projects,
          skills,
          resumeText,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      console.log("res interviewdata-=-=--", res?.data);

      onStart(res?.data);
    } catch (error) {
      console.error("Error creating interview:", error);
      toast.error("Failed to create interview. Please try again.");
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src="/ai.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/60" />

      <motion.div className="relative z-10 p-[2px] rounded-3xl overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl w-full rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row backdrop-blur-sm"
        >
          <motion.div
            initial={{ x: -60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="w-full lg:w-2/5 p-4 flex flex-col justify-between relative overflow-hidden bg-gradient-to-br from-[#dff6ff] via-[#f8fbff] to-[#eef2ff]"
          >
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-12">
                <div className="bg-white/10 p-2 rounded-xl backdrop-blur-sm">
                  <HiSparkles className="text-blue-300 text-xl" />
                </div>
                <span className="text-black text-sm font-semibold tracking-wide">
                  InterviewIQ.AI
                </span>
              </div>

              <div className="mb-12">
                <h2 className="text-black text-3xl font-bold leading-snug mb-3">
                  Setup Your <br />
                  <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    Dream Interview
                  </span>
                </h2>
                <p className="text-slate-800 text-sm leading-relaxed">
                  Configure your preferences and start practicing with
                  AI-powered interview simulations.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                {features.map((f, i) => {
                  const Icon = f.icon;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      className="flex items-center gap-3 bg-white/5 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/10 hover:bg-white/10 transition-all group"
                    >
                      <div
                        className={`w-10 h-10 rounded-lg ${f.bgLight} bg-opacity-20 flex items-center justify-center shrink-0 group-hover:scale-110 transition`}
                      >
                        <Icon className={`${f.iconColor} text-base`} />
                      </div>
                      <div>
                        <p className="text-black text-sm font-semibold">
                          {f.title}
                        </p>
                        <p className="text-slate-700 text-xs">{f.desc}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <div className="relative z-10 mt-12 pt-6 border-t border-white/10">
              <p className="text-slate-700 text-xs text-center">
                Powered by advanced AI technology
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-3/5 p-6 bg-white/95 flex flex-col justify-center gap-6"
          >
            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-bold text-slate-900">
                Let's Get Started
              </h3>
              <p className="text-slate-500 text-sm mt-1">
                Fill in your details to begin your interview journey
              </p>
            </div>

            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all">
                <FaBriefcase className="text-slate-400 text-sm" />
                <input
                  type="text"
                  placeholder="e.g. Frontend Developer, Product Manager"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 outline-none"
                />
              </div>

              <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 focus-within:border-purple-500 focus-within:ring-2 focus-within:ring-purple-500/20 transition-all">
                <FaClock className="text-slate-400 text-sm" />
                <input
                  type="text"
                  placeholder="e.g. Fresher, 2 years, Senior (5+ years)"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 outline-none"
                />
              </div>

              <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-500/20 transition-all">
                <FaLayerGroup className="text-slate-400 text-sm" />
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full bg-transparent outline-none text-sm text-slate-800 appearance-none cursor-pointer"
                >
                  <option value="" disabled>
                    Select Interview Type
                  </option>
                  <option value="Technical">💻 Technical Interview</option>
                  <option value="HR">🗣️ Non-Technical Interview</option>
                  <option value="mixed">🎯 Mixed (Both)</option>
                </select>
              </div>
            </div>

            {!analyzingDone && (
              <div className="mt-2">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Upload Resume
                </label>
                <label className="group relative flex flex-col items-center justify-center gap-3 p-6 rounded-xl cursor-pointer transition-all border-2 border-dashed border-slate-300 hover:border-blue-400 hover:bg-blue-50/30">
                  <div className="w-14 h-14 flex items-center justify-center rounded-full bg-blue-50 group-hover:bg-blue-100 transition group-hover:scale-105">
                    <FaFileUpload className="text-blue-500 text-xl" />
                  </div>

                  <div className="text-center">
                    <p className="text-sm font-medium text-slate-700">
                      {resumeFile ? resumeFile.name : "Click to upload your resume"}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      PDF only • Max 5MB
                    </p>
                  </div>

                  <input
                    type="file"
                    accept="application/pdf"
                    className="hidden"
                    onChange={(e: any) => {
                      if (e.target.files[0]) {
                        setResumeFile(e.target.files[0]);
                      }
                    }}
                  />
                </label>

                {resumeFile && (
                  <motion.button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      handleResumeUpload();
                    }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={analyzing}
                    className="mt-4 w-full px-4 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {analyzing ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg
                          className="animate-spin h-4 w-4 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Analyzing Resume...
                      </span>
                    ) : (
                      "Analyze Resume"
                    )}
                  </motion.button>
                )}
              </div>
            )}
            
            {analyzingDone && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-5 space-y-5 border border-blue-100"
              >
                <div className="flex items-center gap-2">
                  <FaCheckCircle className="text-green-500 text-lg" />
                  <h3 className="text-lg font-semibold text-slate-800">
                    Resume Analysis Complete
                  </h3>
                </div>

                {projects.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <FaRocket className="text-indigo-500 text-sm" />
                      <p className="text-sm font-semibold text-indigo-600">
                        Projects
                      </p>
                    </div>
                    <ul className="grid grid-cols-1 gap-2">
                      {projects.map((project, index) => (
                        <li
                          key={index}
                          className="text-sm text-slate-700 flex items-start gap-2"
                        >
                          <span className="text-indigo-400 mt-1">•</span>
                          <span>{project}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {skills.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <FaBrain className="text-purple-500 text-sm" />
                      <p className="text-sm font-semibold text-purple-600">
                        Skills Detected
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill, index) => (
                        <span
                          key={index}
                          className="px-3 py-1.5 text-xs font-medium bg-white text-purple-700 rounded-lg shadow-sm border border-purple-100"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleStart}
              disabled={!role || !experience || !type}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-slate-900 to-slate-800 text-white py-3.5 rounded-xl font-semibold text-sm hover:shadow-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed mt-2"
            >
              Start Interview
              <BsArrowRight className="text-sm" />
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Step1Setup;