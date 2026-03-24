"use client";
import { motion } from "framer-motion";
import { FaRobot } from "react-icons/fa";
import { WiStars } from "react-icons/wi";
import { FcGoogle } from "react-icons/fc";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "@/utils/firebase";
import axios from "axios";
import { API_ENDPOINTS } from "@/utils/config";
import { useDispatch } from "react-redux";
import { setUserData } from "@/redux/userSlice";

const Auth = ({ isModel = false, onSuccess }: { isModel?: boolean, onSuccess?: () => void }) => {
  const dispatch = useDispatch()
  const handleGoogleAuth=async()=>{
    try {
      const response=await signInWithPopup(auth,provider)
      let user=response.user;
      let name=user.displayName;
      let email=user.email;
      let url=API_ENDPOINTS.GOOGLE_AUTH
      const res= await axios.post(url,{
        name,email
      },
    {withCredentials:true})
    dispatch(setUserData(res.data))
     onSuccess?.()     
    } catch (error) {
      console.log("Error in Login",error)
    }
  }
  return (
     <div className={!isModel ? "min-h-screen bg-gradient-to-br from-[#dff6ff] via-[#f8fbff] to-[#eef2ff] flex items-center justify-center px-6 py-20" : ""}>
      
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative bg-white/60 backdrop-blur-xl p-10 max-w-[420px] w-full flex flex-col items-center rounded-3xl shadow-2xl border border-white/40"
      >

        <div className="absolute -top-10 w-40 h-40 bg-blue-200 blur-3xl opacity-30 rounded-full"></div>

        <div className="flex items-center gap-3 mb-6 z-10">
          <div className="bg-gradient-to-r from-black to-gray-800 p-3 rounded-xl shadow-lg">
            <FaRobot size={22} className="text-white" />
          </div>
          <h2 className="text-black font-semibold text-[20px] tracking-wide">
            InterviewIQ.AI
          </h2>
        </div>

        <h2 className="text-[30px] text-black font-bold mb-6 text-center z-10">
          Continue with your account
        </h2>

        <div className="flex gap-2 items-center bg-gradient-to-r from-green-200 to-green-100 rounded-full px-5 py-2 shadow-md hover:scale-105 transition-transform z-10">
          <WiStars size={24} className="text-yellow-500" />
          <p className="font-medium text-black text-sm">
            AI Smart Interview
          </p>
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm text-center mt-4 mb-8 leading-relaxed z-10">
          Practice smarter with AI-powered interviews. Get instant feedback,
          improve answers, and boost confidence 🚀
        </p>

        {/* Google Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
           onClick={handleGoogleAuth}
          className="w-full bg-black text-white rounded-xl px-6 py-3 flex justify-center gap-3 items-center shadow-lg hover:bg-gray-900 transition-all duration-300"
        >
          <FcGoogle size={24} />
          Continue with Google
        </motion.button>

        <p className="text-xs text-emerald-400 mt-6 text-center">
          By continuing, you agree to our Terms & Privacy Policy
        </p>


        {isModel && (
          <button
            onClick={onSuccess}
            className="absolute top-4 right-4 text-gray-400 hover:text-black text-xl z-10"
          >
            ✕
          </button>
        )}

        <div className="absolute -top-10 w-40 h-40 bg-blue-200 blur-3xl opacity-30 rounded-full"></div>

      </motion.div>
    </div>
  );
};

export default Auth;
