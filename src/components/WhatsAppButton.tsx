import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/5511999999999"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0, y: 20 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      whileHover={{ scale: 1.1, y: -5 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 sm:bottom-12 sm:right-12 z-50 group"
      title="Falar no WhatsApp"
    >
      <div className="absolute inset-0 bg-emerald-400 rounded-full blur-xl opacity-20 group-hover:opacity-40 animate-pulse transition-opacity"></div>
      <div className="relative w-16 h-16 sm:w-20 sm:h-20 bg-emerald-500 text-white rounded-2xl flex items-center justify-center shadow-[0_15px_40px_-10px_rgba(16,185,129,0.5)] group-hover:bg-emerald-600 transition-all duration-500 overflow-hidden">
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <MessageCircle size={32} className="sm:w-10 sm:h-10" />
        </motion.div>
        
        {/* Subtle Shine Effect */}
        <div className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:left-[100%] transition-all duration-1000 ease-in-out"></div>
      </div>
    </motion.a>
  );
}
