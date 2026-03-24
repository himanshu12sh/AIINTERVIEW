"use client";

import { motion } from "framer-motion";
import { 
  FaTwitter, 
  FaGithub, 
  FaLinkedin, 
  FaHeart,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhone,
  FaArrowUp
} from "react-icons/fa";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-b from-gray-50 to-white border-t border-gray-100 mt-20">
      {/* Decorative top gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-400/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">AI</span>
              </div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                InterviewAI
              </h3>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Master your interviews with AI-powered feedback, personalized practice, and actionable insights.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a 
                href="#" 
                className="w-9 h-9 rounded-full bg-gray-100 hover:bg-purple-100 text-gray-600 hover:text-purple-600 flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Twitter"
              >
                <FaTwitter size={16} />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 rounded-full bg-gray-100 hover:bg-purple-100 text-gray-600 hover:text-purple-600 flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="GitHub"
              >
                <FaGithub size={16} />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 rounded-full bg-gray-100 hover:bg-purple-100 text-gray-600 hover:text-purple-600 flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={16} />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4"
          >
            <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5">
              {['Features', 'Pricing', 'About Us', 'Blog'].map((item, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-gray-500 hover:text-purple-600 text-sm transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-1.5 h-0.5 bg-purple-500 transition-all duration-300" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Support */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4"
          >
            <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">Support</h4>
            <ul className="space-y-2.5">
              {['Help Center', 'Contact Us', 'Privacy Policy', 'Terms of Service'].map((item, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-gray-500 hover:text-purple-600 text-sm transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-1.5 h-0.5 bg-purple-500 transition-all duration-300" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-4"
          >
            <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-500 text-sm group">
                <FaEnvelope className="text-purple-500 group-hover:scale-110 transition-transform" size={14} />
                <a href="mailto:hello@interviewai.com" className="hover:text-purple-600 transition-colors">
                  hello@interviewai.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-gray-500 text-sm group">
                <FaPhone className="text-purple-500 group-hover:scale-110 transition-transform" size={14} />
                <a href="tel:+1234567890" className="hover:text-purple-600 transition-colors">
                  +1 (234) 567-890
                </a>
              </div>
              <div className="flex items-start gap-3 text-gray-500 text-sm">
                <FaMapMarkerAlt className="text-purple-500 mt-0.5" size={14} />
                <span>123 AI Street, Tech Valley,<br />SV 12345, United States</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 my-8"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gray-400 text-sm text-center"
          >
            © {currentYear} InterviewAI. All rights reserved. Made with{' '}
            <FaHeart className="inline text-red-500 animate-pulse" size={12} />{' '}
            for interview success
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex gap-6"
          >
            <a href="#" className="text-gray-400 hover:text-purple-600 text-xs transition-colors">
              Privacy
            </a>
            <a href="#" className="text-gray-400 hover:text-purple-600 text-xs transition-colors">
              Terms
            </a>
            <a href="#" className="text-gray-400 hover:text-purple-600 text-xs transition-colors">
              Cookies
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 bg-gradient-to-r from-purple-500 to-purple-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-50 group"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ y: -4 }}
        transition={{ delay: 1, duration: 0.3 }}
        aria-label="Scroll to top"
      >
        <FaArrowUp size={18} className="group-hover:animate-bounce" />
      </motion.button>
    </footer>
  );
}