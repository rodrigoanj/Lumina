import { motion } from 'motion/react';
import { ArrowRight, MessageCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[95vh] md:min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2070&auto=format&fit=crop"
          alt="Luxury Dental Clinic"
          className="w-full h-full object-cover grayscale-[0.1]"
          referrerPolicy="no-referrer"
        />
        {/* Dynamic Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/40 to-white md:bg-gradient-to-r md:from-white md:via-white/70 md:to-transparent"></div>
        <div className="absolute inset-0 bg-sky-900/5 mix-blend-overlay"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10 w-full">
        <div className="max-w-4xl text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: 80 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="absolute -top-12 left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 h-[1.5px] bg-sky-400"
            ></motion.div>
            
            <motion.span 
              initial={{ opacity: 0, letterSpacing: "0.5em" }}
              animate={{ opacity: 1, letterSpacing: "0.2em" }}
              transition={{ delay: 0.2, duration: 1 }}
              className="text-sky-500 font-bold text-[10px] sm:text-xs uppercase mb-8 block"
            >
              Excelência em Estética Oral
            </motion.span>

            <h1 className="leading-[1.1] mb-10 tracking-tight text-slate-900">
              Sua <span className="italic font-serif text-sky-600 font-medium">melhor versão</span> <br className="hidden lg:block"/>
              começa pelo sorriso.
            </h1>

            <p className="text-slate-500 text-base sm:text-lg md:text-xl lg:max-w-md mb-12 sm:mb-16 leading-relaxed mx-auto md:mx-0 font-medium opacity-90">
              Especialistas em facetas de porcelana e design de sorriso com tecnologia digital avançada de nível global.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center md:justify-start">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto bg-slate-900 text-white px-12 py-5 rounded-full font-bold flex items-center justify-center gap-3 shadow-2xl shadow-slate-200 transition-all hover:shadow-sky-100"
              >
                Agendar Consulta
                <ArrowRight size={20} className="text-sky-400" />
              </motion.button>
              
              <motion.a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto bg-white/80 backdrop-blur text-slate-700 border border-slate-200 px-12 py-5 rounded-full font-bold flex items-center justify-center gap-3 hover:bg-white transition-all shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)]"
              >
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                WhatsApp
              </motion.a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1.2 }}
            className="mt-24 sm:mt-32 flex flex-wrap items-center justify-center md:justify-start gap-12 sm:gap-20"
          >
            {[
              { label: "Pacientes Felizes", value: "15k+" },
              { label: "Corpo Clínico", value: "12+" },
              { label: "Satisfação", value: "100%" }
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center md:items-start group transition-transform hover:scale-105 duration-500">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-light text-slate-900 tracking-tighter group-hover:text-sky-600 transition-colors">{stat.value}</span>
                <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400 mt-3">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Elegant scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 w-6 h-10 border-2 border-gray-300 rounded-full flex justify-center pt-2 hidden md:flex"
      >
        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
      </motion.div>
    </section>
  );
}
