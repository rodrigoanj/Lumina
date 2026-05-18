import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  const stats = [
    { label: 'Pacientes Satisfeitos', value: '15.000+' },
    { label: 'Anos de Históra', value: '15' },
    { label: 'Prêmios de Design', value: '08' },
    { label: 'Especialistas', value: '12' },
  ];

  return (
    <section id="sobre" className="py-32 sm:py-48 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative z-10 rounded-[3rem] sm:rounded-[4.5rem] overflow-hidden shadow-[0_30px_100px_-20px_rgba(0,0,0,0.15)] group">
              <img
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1970&auto=format&fit=crop"
                alt="High-end Dental Environment"
                className="w-full h-auto grayscale-[0.05] transition-transform duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-sky-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
            </div>
            {/* Elegant Background Accents */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-16 -left-16 w-64 h-64 border border-sky-100 rounded-full z-0 opacity-40"
            ></motion.div>
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-amber-50 rounded-full blur-3xl opacity-60 z-0"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col text-center lg:text-left order-1 lg:order-2"
          >
            <motion.span 
              initial={{ opacity: 0, letterSpacing: "0.5em" }}
              whileInView={{ opacity: 1, letterSpacing: "0.3em" }}
              viewport={{ once: true }}
              className="text-sky-500 font-bold text-[10px] sm:text-xs uppercase mb-8 block"
            >
              Nossa Essência
            </motion.span>
            <h2 className="mb-10 leading-tight tracking-tight">
              Excelência clínica com um <br/>
              <span className="text-sky-600 italic font-serif font-medium underline underline-offset-8 decoration-sky-100">olhar artístico</span>
            </h2>
            <p className="text-slate-500 text-base sm:text-lg lg:text-xl mb-12 leading-relaxed font-medium opacity-80">
              Na Lumina, acreditamos que cada sorriso é uma obra de arte única. Nossa clínica foi projetada para oferecer uma jornada de bem-estar que une ciência e sensibilidade.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16 text-left max-w-lg mx-auto lg:mx-0">
              {[
                'Tecnologia 3D de Precisão',
                'Ambiente Ultra Privativo',
                'Materiais de Nível Global',
                'Atendimento Personnalisé'
              ].map((item) => (
                <li key={item} className="flex items-center gap-4 text-slate-700 font-semibold text-xs sm:text-sm tracking-wide uppercase">
                  <div className="w-1.5 h-1.5 bg-sky-400 rounded-full shrink-0"></div>
                  {item}
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-2 gap-10 sm:gap-16 border-t border-slate-100 pt-12">
              {stats.map((stat, i) => (
                <div key={i} className="flex flex-col items-center lg:items-start group">
                  <span className="text-4xl sm:text-5xl font-light text-slate-900 leading-none tracking-tighter transition-colors group-hover:text-sky-600">{stat.value}</span>
                  <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mt-3">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
