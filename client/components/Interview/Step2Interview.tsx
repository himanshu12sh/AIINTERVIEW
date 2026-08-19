"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Timer from "./Timer";
import { FaMicrophone, FaStop, FaPaperPlane, FaSpinner, FaCheck, FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";
import axios from "axios";
import { API_ENDPOINTS } from "@/utils/config";

type Props = {
  interviewData: any;
  onFinish: (report: any) => void;
};

const Step2Interview = ({ interviewData, onFinish }: Props) => {
  const { interviewId, userName, questions } = interviewData;

  const [isRecording, setIsRecording] = useState(false);
  const [isIntroPhase, setIntroPhase] = useState(true);
  const [isAiPlaying, setIsAiPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [timeLeft, setTimeLeft] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [voiceGender, setVoiceGender] = useState<"male" | "female">("female");
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [subtitle, setSubtitle] = useState("");
  const [feedback, setFeedback] = useState("");
  const [showFeedback, setShowFeedback] = useState(false);
  const [answers, setAnswers] = useState<any[]>([]);
  const [isFinishing, setIsFinishing] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const recognitionRef = useRef<any>(null);
  const isPlayingRef = useRef(false);      
  const hasStartedRef = useRef(false);    
  const shouldStartRecognition = useRef(false);

  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;
  const videoSource = "/ai.mp4";

  useEffect(() => {
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length === 0) return;

      const femaleVoice = voices.find((v) =>
        v.name.toLowerCase().includes("zira") ||
        v.name.toLowerCase().includes("samantha") ||
        v.name.toLowerCase().includes("female")
      );
      if (femaleVoice) { setSelectedVoice(femaleVoice); setVoiceGender("female"); return; }

      const maleVoice = voices.find((v) =>
        v.name.toLowerCase().includes("mark") ||
        v.name.toLowerCase().includes("david") ||
        v.name.toLowerCase().includes("male")
      );
      if (maleVoice) { setSelectedVoice(maleVoice); setVoiceGender("male"); return; }

      setSelectedVoice(voices[0]);
      setVoiceGender("female");
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  // Speech Recognition Setup
  useEffect(() => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) {
      console.error("Speech recognition not supported");
      return;
    }

    const recognition = new SR();
    recognition.lang = "en-US";
    recognition.continuous = true;
    recognition.interimResults = true; // Changed to true for better real-time feedback
    recognition.maxAlternatives = 1;

    recognition.onresult = (event: any) => {
      let finalTranscript = "";
      let interimTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript + " ";
        } else {
          interimTranscript += transcript;
        }
      }

      if (finalTranscript) {
        setAnswer((prev) => {
          // Remove any previous interim text if needed
          return prev + finalTranscript;
        });
      }
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error:", event.error);
      if (event.error === "no-speech") {
        console.log("No speech detected");
      } else if (event.error === "audio-capture") {
        console.error("No microphone found");
        alert("Please allow microphone access to use voice input");
      } else if (event.error === "not-allowed") {
        console.error("Microphone access denied");
        alert("Microphone access denied. Please allow microphone access in your browser settings");
      }
      setIsRecording(false);
    };

    recognition.onstart = () => {
      console.log("Speech recognition started");
      setIsRecording(true);
    };

    recognition.onend = () => {
      console.log("Speech recognition ended");
      setIsRecording(false);
      
      // Restart if still should be recording
      if (shouldStartRecognition.current && !isAiPlaying && !showFeedback) {
        try {
          recognition.start();
        } catch (e) {
          console.error("Error restarting recognition:", e);
        }
      }
    };

    recognitionRef.current = recognition;

    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  const speakText = useCallback((text: string): Promise<void> => {
    return new Promise((resolve) => {
      if (!window.speechSynthesis || !selectedVoice) {
        resolve();
        return;
      }

      window.speechSynthesis.cancel();

      setTimeout(() => {
        const utterance = new SpeechSynthesisUtterance(text);
        if (selectedVoice) utterance.voice = selectedVoice;
        utterance.rate = 0.95;
        utterance.pitch = 1;
        utterance.volume = 1;

        utterance.onstart = () => {
          setIsAiPlaying(true);
          isPlayingRef.current = true; 
          if (videoRef.current) {
            videoRef.current.play().catch(console.error);
          }
        };

        utterance.onboundary = (e: SpeechSynthesisEvent) => {
          if (e.name === "word") {
            setSubtitle(text.substring(0, e.charIndex + e.charLength));
          }
        };

        utterance.onend = () => {
          setIsAiPlaying(false);
          isPlayingRef.current = false;
          setSubtitle("");
          if (videoRef.current) {
            videoRef.current.pause();
            videoRef.current.currentTime = 0;
          }
          resolve();
        };

        utterance.onerror = (e: SpeechSynthesisErrorEvent) => {
          if (e.error === "interrupted") { resolve(); return; }
          console.error("Speech error:", e.error);
          setIsAiPlaying(false);
          isPlayingRef.current = false;
          setSubtitle("");
          if (videoRef.current) {
            videoRef.current.pause();
            videoRef.current.currentTime = 0;
          }
          resolve();
        };

        window.speechSynthesis.speak(utterance);
      }, 200);
    });
  }, [selectedVoice]);

  // Interview Flow
  useEffect(() => {
    if (!selectedVoice) return;
    if (isPlayingRef.current) return;
    if (hasStartedRef.current && isIntroPhase) return;
    if (showFeedback) return;

    const runInterview = async () => {
      hasStartedRef.current = true;
      try {
        if (isIntroPhase) {
          await speakText(`Hi ${userName}, it's great to meet you today. I hope you're feeling well and confident.`);
          await speakText(`I will ask you ${totalQuestions} questions. Just answer them naturally. Let's begin.`);
          setIntroPhase(false);
        } else {
          if (currentIndex > 0) {
            await new Promise((r) => setTimeout(r, 800));
          }
          if (currentIndex === questions.length - 1) {
            await speakText(`Alright, last question. This one might be a bit more challenging.`);
            await new Promise((r) => setTimeout(r, 500));
          }
          await speakText(currentQuestion.question);
        }
      } catch (error) {
        console.error("Interview flow error:", error);
      }
    };

    runInterview();
  }, [selectedVoice, isIntroPhase, currentIndex, showFeedback]);

  // Auto start/stop mic when AI speaking state changes
  useEffect(() => {
    if (!recognitionRef.current || isIntroPhase) return;
    if (showFeedback) {
      shouldStartRecognition.current = false;
      return;
    }

    if (isAiPlaying) {
      shouldStartRecognition.current = false;
      if (isRecording) {
        recognitionRef.current.stop();
        setIsRecording(false);
      }
    } else {
      shouldStartRecognition.current = true;
      setAnswer("");
      // Small delay before starting recognition
      setTimeout(() => {
        try {
          recognitionRef.current.start();
          setIsRecording(true);
        } catch (e) {
          console.error("Error starting recognition:", e);
        }
      }, 500);
    }
  }, [isAiPlaying, showFeedback, isIntroPhase]);

  // Timer
  useEffect(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    if (isIntroPhase || isAiPlaying || showFeedback) return;

    const initialTime = Number(currentQuestion?.timeLimit) || 60;
    setTimeLeft(initialTime);

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          timerRef.current = null;
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isIntroPhase, isAiPlaying, currentIndex, showFeedback]);

  // Cleanup
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      window.speechSynthesis.cancel();
      shouldStartRecognition.current = false;
      recognitionRef.current?.stop();
    };
  }, []);

  const stopMic = () => {
    shouldStartRecognition.current = false;
    if (recognitionRef.current && isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    }
  };

  const toggleMic = () => {
    if (!recognitionRef.current) {
      alert("Speech recognition not supported in this browser");
      return;
    }
    if (isRecording) {
      stopMic();
    } else {
      shouldStartRecognition.current = true;
      try {
        recognitionRef.current.start();
        setIsRecording(true);
      } catch (e) {
        console.error("Mic start error:", e);
      }
    }
  };

  const handleAutoSubmit = async () => {
    if (isSubmitting || showFeedback) return;
    await handleSubmit(true);
  };

  const handleSubmit = async (isAuto = false) => {
    if (isSubmitting || isAiPlaying || showFeedback) return;
    
    stopMic();
    setIsSubmitting(true);
    
    try {
      const timeTaken = Number(currentQuestion?.timeLimit) - timeLeft;
      const token = localStorage.getItem("token");
      
      const res = await axios.post(
        `${API_ENDPOINTS.SUBMIT_INTERVIEW}`,
        {
          interviewId,
          questionIndex: currentIndex,
          answer: answer.trim() || "No answer provided",
          timeTaken: timeTaken
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const feedbackText = res.data.feedback;
      setFeedback(feedbackText);
      setShowFeedback(true);
      
      setAnswers(prev => [...prev, {
        question: currentQuestion.question,
        answer: answer.trim() || "No answer provided",
        feedback: feedbackText,
        timeTaken: timeTaken
      }]);
      
      await speakText(feedbackText);
      
      setIsSubmitting(false);
      
    } catch (error) {
      console.error("Submit error:", error);
      setFeedback("Error submitting answer. Please try again.");
      setShowFeedback(true);
      setIsSubmitting(false);
    }
  };

  const handleNextQuestion = async () => {
    setShowFeedback(false);
    setFeedback("");
    setAnswer("");
    
    if (currentIndex + 1 < totalQuestions) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handleFinishInterview = async () => {
    if (isFinishing) return;
    setIsFinishing(true);
    
    try {
      stopMic();
      window.speechSynthesis.cancel();
      
      const token = localStorage.getItem("token");
      
      const res = await axios.post(
        `${API_ENDPOINTS.FINISH_INTERVIEW}`,
        { interviewId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      onFinish(res.data);
    } catch (error) {
      console.error("Finish interview error:", error);
      setIsFinishing(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen p-4 sm:p-6 bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden">
      <div className="bg-white w-full max-w-[85vw] min-h-[85vh] rounded-3xl shadow-2xl border border-gray-200 flex flex-col lg:flex-row overflow-hidden">

        {/* Left Panel */}
        <div className="w-full lg:w-[40%] bg-gradient-to-br from-gray-50 to-slate-100 flex flex-col items-center p-6 space-y-4 border-r border-gray-200">
          <div className="w-full max-w-md rounded-2xl shadow-xl overflow-hidden bg-gray-100">
            <video
              src={videoSource}
              key={videoSource}
              ref={videoRef}
              loop
              playsInline
              preload="auto"
              className="w-full h-auto object-cover"
            />
          </div>

          {subtitle && (
            <div className="w-full max-w-md bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
              <p className="text-emerald-600 text-sm font-medium text-center leading-relaxed">
                {subtitle}
              </p>
            </div>
          )}

          <div className="w-full max-w-md bg-white shadow-lg p-5 rounded-xl border border-gray-200">
            <div className="flex items-center justify-between">
              <p className="text-gray-700 text-sm font-semibold">Interview Status</p>
              {isAiPlaying && (
                <p className="text-sm font-bold text-emerald-600 animate-pulse">
                  AI Speaking...
                </p>
              )}
              {isRecording && !isAiPlaying && !showFeedback && (
                <p className="text-sm font-bold text-red-500 animate-pulse">
                  🎙 Recording...
                </p>
              )}
            </div>
            <div className="h-px bg-gray-200 my-3" />

            <div className="flex justify-center items-center py-2">
              <Timer
                timeLeft={timeLeft}
                totalTime={Number(currentQuestion?.timeLimit) || 60}
              />
            </div>

            <div className="h-px bg-gray-200 my-3" />

            <div className="flex items-center justify-between">
              <div className="flex flex-col items-center">
                <p className="text-3xl font-bold text-emerald-500">{currentIndex + 1}</p>
                <p className="text-xs text-gray-500 font-medium">Current Question</p>
              </div>
              <div className="h-8 w-px bg-gray-200" />
              <div className="flex flex-col items-center">
                <p className="text-3xl font-bold text-emerald-500">{totalQuestions}</p>
                <p className="text-xs text-gray-500 font-medium">Total Questions</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="flex-1 flex flex-col gap-4 p-6 bg-white">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 bg-emerald-500 rounded-full animate-pulse" />
            <p className="text-emerald-600 font-semibold text-sm uppercase tracking-wide">
              AI Smart Interview
            </p>
          </div>

          {/* Question Card */}
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full bg-gradient-to-r from-emerald-50 to-teal-50 border-2 border-emerald-200 p-6 rounded-2xl shadow-sm"
          >
            <p className="text-gray-500 text-sm mb-2 font-medium">
              Question {currentIndex + 1} of {totalQuestions}
            </p>
            <p className="text-xl font-semibold text-gray-800 leading-relaxed">
              {currentQuestion?.question}
            </p>
          </motion.div>

          {/* Answer & Feedback Section */}
          <div className="w-full flex-1 flex flex-col bg-gray-50 border border-gray-200 rounded-2xl p-5 shadow-sm">
            
            {!showFeedback ? (
              <>
                <p className="text-gray-700 text-sm mb-3 font-semibold">Your Answer</p>
                <textarea
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder={isAiPlaying ? "Wait for AI to finish..." : "Speak or type your answer..."}
                  disabled={isAiPlaying}
                  className="w-full flex-1 min-h-[140px] p-4 bg-white border-2 border-gray-200 rounded-xl text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none disabled:bg-gray-50 disabled:cursor-not-allowed"
                />

                <div className="flex items-center justify-between mt-4 gap-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={toggleMic}
                    disabled={isAiPlaying}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed ${
                      isRecording
                        ? "bg-red-500 text-white shadow-lg shadow-red-200"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300"
                    }`}
                  >
                    {isRecording ? (
                      <><FaStop className="text-sm" /><span>Stop Recording</span></>
                    ) : (
                      <><FaMicrophone className="text-sm" /><span>Record Answer</span></>
                    )}
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleSubmit(false)}
                    disabled={!answer.trim() || isSubmitting || isAiPlaying}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <><FaSpinner className="animate-spin" /><span>Submitting...</span></>
                    ) : (
                      <>
                        <FaPaperPlane className="text-sm" />
                        <span>Submit Answer</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2 mb-3">
                  <FaCheck className="text-emerald-500" />
                  <p className="text-gray-700 text-sm font-semibold">AI Feedback</p>
                </div>
                <div className="w-full flex-1 bg-gradient-to-r from-emerald-50 to-teal-50 border-2 border-emerald-200 rounded-xl p-4">
                  <p className="text-gray-700 leading-relaxed">{feedback}</p>
                </div>
                
                <div className="flex justify-end mt-4">
                  {currentIndex + 1 === totalQuestions ? (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleFinishInterview}
                      disabled={isFinishing}
                      className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isFinishing ? (
                        <><FaSpinner className="animate-spin" /><span>Finishing...</span></>
                      ) : (
                        <>
                          <FaCheck className="text-sm" />
                          <span>Finish Interview</span>
                        </>
                      )}
                    </motion.button>
                  ) : (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleNextQuestion}
                      className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md hover:shadow-lg transition-all"
                    >
                      <FaArrowRight className="text-sm" />
                      <span>Next Question</span>
                    </motion.button>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Progress dots */}
          <div className="flex items-center gap-2 justify-center">
            {questions.map((_: any, idx: number) => (
              <div
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx < currentIndex
                    ? "bg-emerald-500 w-6"
                    : idx === currentIndex
                    ? "bg-emerald-400 w-8"
                    : "bg-gray-200 w-3"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step2Interview;