"use client";

import { FaRobot, FaCoins } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { LuLogOut, LuHistory, LuChevronDown, LuUser } from "react-icons/lu";
import axios from "axios";
import { API_ENDPOINTS } from "@/utils/config";
import { setUserData } from "@/redux/userSlice";
import { toast } from "sonner";
import Auth from "@/app/auth/page";
import { useRouter } from "next/navigation";

const Navbar = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const user = useSelector((state: any) => state.user.userData);
  const initial = user?.user?.name ? user?.user?.name.charAt(0).toUpperCase() : "--";
  const [profile, setProfile] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleLogout = async () => {
    try {
      const token = localStorage.getItem("token");
      
      await axios.get(`${API_ENDPOINTS.LOGOUT_USER}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      
      dispatch(setUserData(null));
      setProfile(false);
      toast.success("Logout Successful!");
      router.push("/");
    } catch (error) {
      console.log("Logout error:", error);
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      dispatch(setUserData(null));
      toast.error("Logout Failed!");
    }
  };

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="sticky top-0 z-50 px-4 pt-4"
      >
        <div className="max-w-7xl mx-auto">
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg border border-gray-200 px-6 py-3.5 flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => router.push("/")}>
              <div className="w-11 h-11 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow">
                <FaRobot size={22} className="text-white" />
              </div>
              <div>
                <h2 className="text-gray-900 font-bold text-xl tracking-tight">
                  InterviewIQ<span className="text-blue-600">.AI</span>
                </h2>
                <p className="text-xs text-gray-500 -mt-0.5">Smart Interview Platform</p>
              </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-3">
              {user ? (
                <>
                  {/* Credits Badge */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200 px-4 py-2 rounded-xl shadow-sm"
                  >
                    <FaCoins className="text-yellow-500 text-lg" />
                    <div>
                      <p className="text-sm font-bold text-gray-800">
                        {user?.user?.credits || 0}
                      </p>
                      <p className="text-xs text-gray-500 -mt-0.5">Credits</p>
                    </div>
                  </motion.div>

                  {/* Profile Dropdown */}
                  <div className="relative">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setProfile(!profile)}
                      className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 rounded-xl px-3 py-2 transition-colors"
                    >
                      <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-md">
                        {initial}
                      </div>
                      <LuChevronDown className={`text-gray-500 transition-transform ${profile ? 'rotate-180' : ''}`} />
                    </motion.button>

                    <AnimatePresence>
                      {profile && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-14 right-0 w-72 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden z-50"
                        >
                          {/* User Info Header */}
                          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white text-xl font-bold">
                                {initial}
                              </div>
                              <div className="flex-1">
                                <p className="text-white font-semibold text-lg truncate">
                                  {user?.user?.name}
                                </p>
                                <p className="text-blue-100 text-sm truncate">
                                  {user?.user?.email}
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Credits Section */}
                          <div className="p-4 bg-gray-50 border-b border-gray-200">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <FaCoins className="text-yellow-500" />
                                <span className="text-sm font-medium text-gray-700">Available Credits</span>
                              </div>
                              <span className={`text-lg font-bold ${user?.user?.credits > 0 ? 'text-green-600' : 'text-red-500'}`}>
                                {user?.user?.credits || 0}
                              </span>
                            </div>
                            {user?.user?.credits <= 0 && (
                              <button
                                onClick={() => {
                                  router.push("/pricing");
                                  setProfile(false);
                                }}
                                className="mt-2 w-full bg-blue-600 text-white text-sm py-2 rounded-lg hover:bg-blue-700 transition-colors"
                              >
                                Get Credits
                              </button>
                            )}
                          </div>

                          {/* Menu Items */}
                          <div className="py-2">
                            <button
                              onClick={() => {
                                router.push("/interview-history");
                                setProfile(false);
                              }}
                              className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                            >
                              <LuHistory className="text-lg text-gray-500" />
                              Interview History
                            </button>
                            
                            <button
                              onClick={() => {
                                router.push("/pricing");
                                setProfile(false);
                              }}
                              className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                            >
                              <FaCoins className="text-lg text-yellow-500" />
                              Buy Credits
                            </button>

                            <div className="h-px bg-gray-200 my-2" />

                            <button
                              onClick={handleLogout}
                              className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors"
                            >
                              <LuLogOut className="text-lg" />
                              Logout
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowAuthModal(true)}
                  className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  <LuUser className="text-lg" />
                  Login
                </motion.button>
              )}
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Auth Modal */}
      <AnimatePresence>
        {showAuthModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowAuthModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Auth isModel={true} onSuccess={() => setShowAuthModal(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;