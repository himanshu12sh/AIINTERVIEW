"use client";

import { BsArrowLeft, BsDownload, BsStar, BsGraphUp, BsChat, BsClock } from "react-icons/bs";
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useRef, useState } from "react";
import { toast } from "sonner";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

type Props = {
  report: any;
};

const Step3Report = ({ report }: Props) => {
  const router = useRouter();
  const reportRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  
  const {
    finalScore = 0,
    confidence = 0,
    communication = 0,
    correctness = 0,
    questionWiseScore = []
  } = report;

  const questionScoreData = questionWiseScore.map((item: any, index: number) => ({
    name: `Q${index + 1}`,
    score: item.score || 0
  }));

  const skills = [
    { label: "Confidence", value: confidence, icon: BsGraphUp },
    { label: "Communication", value: communication, icon: BsChat },
    { label: "Correctness", value: correctness, icon: BsStar },
  ];

  const score = finalScore;
  const percentage = (score / 10) * 100;

  const getScoreColor = (score: number) => {
    if (score >= 8) return 'text-green-500';
    if (score >= 6) return 'text-yellow-500';
    if (score >= 4) return 'text-orange-500';
    return 'text-red-500';
  };

  const getProgressColor = (score: number) => {
    if (score >= 8) return 'bg-green-500';
    if (score >= 6) return 'bg-yellow-500';
    if (score >= 4) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const handleBack = () => {
    router.back();
  };
const handleDownload = async () => {
  if (!reportRef.current || isDownloading) return;

  setIsDownloading(true);
  const loadingToast = toast.loading("Generating PDF...");

  try {
    // Create a clone of the element
    const element = reportRef.current;
    const clone = element.cloneNode(true) as HTMLElement;
    
    // Style the clone to replace lab colors with hex
    clone.style.all = 'revert';
    clone.style.backgroundColor = '#ffffff';
    
    // Remove any lab color styles
    const allElements = clone.querySelectorAll('*');
    allElements.forEach((el: any) => {
      // Reset problematic styles
      if (el.style.backgroundColor && el.style.backgroundColor.includes('lab')) {
        el.style.backgroundColor = '#ffffff';
      }
      if (el.style.color && el.style.color.includes('lab')) {
        el.style.color = '#000000';
      }
      if (el.style.background && el.style.background.includes('lab')) {
        el.style.background = '#ffffff';
      }
    });
    
    // Add fallback styles to the clone
    const style = document.createElement('style');
    style.textContent = `
      * {
        background-color: #ffffff !important;
        color: #000000 !important;
        border-color: #e5e7eb !important;
      }
      .bg-white, .bg-slate-50, .bg-gray-50 {
        background-color: #ffffff !important;
      }
      .text-gray-600, .text-gray-500, .text-gray-700 {
        color: #374151 !important;
      }
      .text-emerald-500, .text-green-500 {
        color: #10b981 !important;
      }
      .bg-emerald-500, .bg-gradient-to-r {
        background-color: #10b981 !important;
        background-image: none !important;
      }
    `;
    clone.prepend(style);
    
    // Temporarily replace the original with clone
    const parent = element.parentNode;
    const placeholder = document.createElement('div');
    placeholder.style.height = `${element.offsetHeight}px`;
    parent?.insertBefore(placeholder, element);
    element.style.position = 'absolute';
    element.style.left = '-9999px';
    parent?.insertBefore(clone, element);
    
    const canvas = await html2canvas(clone, {
      scale: 2,
      backgroundColor: '#ffffff',
      logging: false,
      useCORS: true,
    });
    
    // Clean up
    parent?.removeChild(clone);
    parent?.removeChild(placeholder);
    element.style.position = '';
    element.style.left = '';

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const imgWidth = 210;
    const pageHeight = 297;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save(`interview_report_${new Date().toISOString().split('T')[0]}.pdf`);
    
    toast.dismiss(loadingToast);
    toast.success("Report downloaded successfully!");
  } catch (error) {
    console.error("Error generating PDF:", error);
    toast.dismiss(loadingToast);
    toast.error("Failed to generate PDF. Please try again.");
  } finally {
    setIsDownloading(false);
  }
};
  return (
    <div ref={reportRef} className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-gray-50 px-4 py-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8"
        >
          <div className="flex gap-3 items-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleBack}
              className="bg-white hover:bg-gray-100 rounded-full p-3 shadow-md transition-all cursor-pointer"
            >
              <BsArrowLeft size={20} className="text-gray-700 font-bold" />
            </motion.button>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                Interview Analytics Dashboard
              </h1>
              <p className="text-gray-500 text-sm mt-1">
                AI-powered performance insights
              </p>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDownload}
            disabled={isDownloading}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-medium shadow-md hover:shadow-lg transition-all disabled:opacity-50"
          >
            {isDownloading ? (
              <><svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg><span>Generating...</span></>
            ) : (
              <><BsDownload size={16} /><span>Download Report</span></>
            )}
          </motion.button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-2xl shadow-lg p-6 text-center"
            >
              <p className="text-gray-600 font-medium mb-4">Overall Score</p>
              <div className="flex justify-center">
                <div style={{ width: 140, height: 140 }}>
                  <CircularProgressbar
                    value={percentage}
                    text={`${finalScore.toFixed(1)}`}
                    styles={buildStyles({
                      textSize: '28px',
                      textColor: '#1f2937',
                      pathColor: finalScore >= 8 ? '#10b981' : finalScore >= 6 ? '#eab308' : finalScore >= 4 ? '#f97316' : '#ef4444',
                      trailColor: '#e5e7eb',
                      pathTransition: 'stroke-dashoffset 0.5s ease',
                    })}
                  />
                </div>
              </div>
              <p className="text-gray-500 text-sm mt-4">out of 10</p>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-gray-600 text-sm">
                  {finalScore >= 8 
                    ? "Excellent performance! Keep up the great work!" 
                    : finalScore >= 6 
                    ? "Good performance. You're on the right track!"
                    : "Room for improvement. Practice makes perfect!"}
                </p>
              </div>
            </motion.div>

            {/* Skills Evaluation Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <BsStar className="text-emerald-500" />
                Skills Evaluation
              </h2>
              
              <div className="space-y-4">
                {skills?.map((skill, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-2">
                        <skill.icon className="text-gray-400 text-sm" />
                        <span className="text-gray-700 text-sm font-medium">{skill.label}</span>
                      </div>
                      <span className={`font-semibold ${getScoreColor(skill.value)}`}>
                        {skill.value.toFixed(1)}/10
                      </span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(skill.value / 10) * 100}%` }}
                        transition={{ duration: 1, delay: 0.5 + idx * 0.1 }}
                        className={`h-full rounded-full ${getProgressColor(skill.value)}`}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-gray-100">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Total Questions</span>
                  <span className="font-semibold text-gray-800">{questionWiseScore.length}</span>
                </div>
                <div className="flex justify-between text-sm mt-2">
                  <span className="text-gray-500">Average Score</span>
                  <span className={`font-semibold ${getScoreColor(finalScore)}`}>
                    {finalScore.toFixed(1)}/10
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white shadow-xl rounded-2xl p-6"
            >
              <p className="text-lg font-semibold text-gray-700 mb-4">
                Performance Analysis
              </p>
              <div className="h-64 sm:h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={questionScoreData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis domain={[0, 10]} />
                    <Tooltip />
                    <Area 
                      type="monotone" 
                      dataKey="score" 
                      stroke="#10b981" 
                      fill="#10b981" 
                      fillOpacity={0.3}
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {questionWiseScore.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <BsClock className="text-emerald-500" />
                  Detailed Question Analysis
                </h2>
                <div className="space-y-4 max-h-[400px] overflow-y-auto">
                  {questionWiseScore.map((q: any, idx: number) => (
                    <div key={idx} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition">
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-medium text-gray-700">Question {idx + 1}</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getScoreColor(q.score)}`}>
                          Score: {q.score}/10
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mb-2">{q.question}</p>
                      <div className="flex gap-3 text-xs text-gray-400">
                        <span>Confidence: {q.confidence}/10</span>
                        <span>Communication: {q.communication}/10</span>
                        <span>Correctness: {q.correctness}/10</span>
                      </div>
                      {q.feedback && (
                        <div className="mt-2 bg-emerald-50 rounded-lg p-2">
                          <p className="text-emerald-700 text-xs">{q.feedback}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step3Report;