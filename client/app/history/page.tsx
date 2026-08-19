"use client";
import Navbar from "@/components/Navbar";
import { API_ENDPOINTS } from "@/utils/config";
import axios from "axios";
import { useEffect, useState } from "react";
import { BsArrowLeft } from "react-icons/bs";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

interface Interview {
  _id: string;
  role: string;
  experience: string;
  finalscore: number;
  status: string;
  mode: string;
  createdAt: string;
}

const page = () => {
  const router = useRouter();
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInterviews = async () => {
      setLoading(true)
      try {
        const token = localStorage.getItem("token")
        
        const res = await axios.get(`${API_ENDPOINTS.GET_ALL_INTERVIEWS}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setInterviews(res?.data);
      } catch (error) {
        console.error("Error fetching interviews:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchInterviews();
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
        return "bg-green-100 text-green-700";
      case "pending":
        return "bg-orange-100 text-orange-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 8) return "text-green-500";
    if (score >= 6) return "text-yellow-500";
    if (score >= 4) return "text-orange-500";
    return "text-red-500";
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-[#dff6ff] via-[#f8fbff] to-[#eef2ff] overflow-hidden">
      <Navbar />

      <div className="max-w-7xl mx-auto flex flex-col gap-4 p-6 mt-8">
        <div className="flex gap-2 items-center">
          <button
            onClick={handleBack}
            className="bg-gray-200 hover:bg-gray-300 rounded-2xl p-3 transition-all duration-200 cursor-pointer"
          >
            <BsArrowLeft size={18} className="text-black font-bold" />
          </button>
          <p className="text-lg font-medium text-gray-600">
            Your Interview History
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div>
          </div>
        ) : interviews.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center h-64 bg-white rounded-2xl shadow-md"
          >
            <p className="text-gray-400 text-lg">No interviews found</p>
            <p className="text-gray-300 text-sm mt-2">
              Start your first interview to see history here
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 space-y-4">
            {interviews.map((interview, index) => (
              <motion.div
                initial={{ opacity: 0, y: -30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                key={interview._id}
                className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 px-6 py-4 flex justify-between items-center cursor-pointer"
                onClick={() => router.push(`/interview/${interview._id}`)}
              >
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-3">
                    <p className="text-gray-400 text-sm font-medium">
                      #{index + 1}
                    </p>
                    <h2 className="font-semibold text-xl text-gray-800 uppercase">
                      {interview.role}
                    </h2>
                  </div>
                  <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                  >
                    <p className="text-gray-500 text-sm max-w-md">
                      {interview.experience || "No experience details available"}
                    </p>
                    <div className="flex items-center gap-3 mt-2">
                      <p className="text-gray-400 text-xs">
                        {formatDate(interview.createdAt)}
                      </p>
                      <span className="text-xs text-gray-400">•</span>
                      <p className="text-gray-400 text-xs capitalize">
                        Mode: {interview.mode || "Technical"}
                      </p>
                    </div>
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="flex items-center gap-6"
                >
                  <div className="text-right">
                    <p className={`font-bold text-2xl ${getScoreColor(interview.finalscore)}`}>
                      {interview.finalscore?.toFixed(1) || "0.0"}
                    </p>
                    <span className="text-gray-400 text-xs font-medium">
                      Overall Score
                    </span>
                  </div>
                  <p
                    className={`text-[11px] font-semibold px-3 py-1.5 rounded-full ${getStatusColor(
                      interview.status
                    )} tracking-wide capitalize`}
                  >
                    {interview.status || "Completed"}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default page;