"use client";

import { FaRobot } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import { FaCoins } from "react-icons/fa";
import { motion } from "framer-motion";
import { useState } from "react";
import { LuLogOut } from "react-icons/lu";
import axios from "axios";
import { API_ENDPOINTS } from "@/utils/config";
import { setUserData } from "@/redux/userSlice";
import { toast } from "sonner";
import Auth from "@/app/auth/page";
import { useRouter } from "next/navigation";

const Navbar = () => {
  const router=useRouter()
 const dispatch = useDispatch()
  const user = useSelector((state: any) => state.user.userData);
  const initial =
    user?.user?.name ? user?.user?.name.charAt(0).toUpperCase() : "--";

  // const [credits, setCredit] = useState(false);
  const [profile, setProfile] = useState(false);
const [showAuthModal, setShowAuthModal] = useState(false);

  const handleLogout = async () => {
    try {
      await axios.get(`${API_ENDPOINTS.LOGOUT_USER}`, { withCredentials: true })
      dispatch(setUserData(null)) 
      // setCredit(false);
      setProfile(false)
      toast.success("Logout Successful!")
    } catch (error) {
      console.log("Logout error:", error);
      toast.error("Logout Failed!")
    }
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: -40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="pt-6 px-4"
      >
        <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-md px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-black p-3 rounded-xl shadow-md">
              <FaRobot size={20} className="text-white" />
            </div>
            <h2 className="text-black font-semibold text-lg tracking-wide">
              InterviewIQ.AI
            </h2>
          </div>

          <div className="flex items-center gap-4">

            {user ? (
              <>
                {/* <div className="relative">
                  <div
                    onClick={() => setCredit(!credits)}
                    className="flex items-center gap-2 bg-zinc-100 px-3 py-1.5 rounded-full shadow-sm cursor-pointer"
                  >
                    <FaCoins className="text-yellow-500" />
                    <span className="text-sm font-medium text-black">
                      {user?.user?.credits || 0}
                    </span>
                  </div>

                  {credits && (
                    <div className="absolute top-14 -left-2 bg-[rgb(247,247,247)] shadow-md p-3 rounded-md w-40">
                      <p className="text-sm mb-2">Want to add credits?</p>
                      <button
                      onClick={()=>router.push("/pricing")}
                      className="w-full bg-black text-white text-sm py-1 rounded cursor-pointer">
                        Add Credits
                      </button>
                    </div>
                  )}
                </div> */}

                <div className="relative">
                  <div
                    onClick={() => setProfile(!profile)}
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-black text-white font-semibold cursor-pointer hover:opacity-90"
                  >
                    {initial}
                  </div>

                  {profile && (
                    <div className="absolute top-12 right-0 w-48 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50">
                      <div className="px-4 py-2 border-b">
                        <p className="text-sm font-semibold text-gray-800">{user?.user?.name}</p>
                        <p className="text-xs text-gray-500">Welcome back 👋</p>
                      </div>
                      <div className="flex flex-col">
                        <button className="text-left px-4 text-blue-400 py-2 text-sm hover:bg-gray-100 transition">
                          Interview History
                        </button>
                        <button
                          onClick={handleLogout}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition"
                        >
                          <LuLogOut className="text-base" />
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <button
                onClick={() => setShowAuthModal(true)}
                className="bg-black text-white text-sm px-4 py-2 rounded-xl hover:bg-gray-800 transition"
              >
                Login
              </button>
            )}

          </div>
        </div>
      </motion.div>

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
    </>
  );
};

export default Navbar;