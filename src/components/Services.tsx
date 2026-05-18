import { motion } from 'motion/react';
import { Sparkles, Star, Anchor, Grid2X2, Droplets, ShieldCheck } from 'lucide-react';

const services = [
  {
    title: 'Clareamento Dental',
    description: 'Recupere o brilho natural dos seus dentes com técnicas a laser seguras e eficazes.',
    icon: Sparkles,
  },
  {
    title: 'Facetas de Porcelana',
    description: 'A perfeição em forma de porcelana. Corrija cor e formato com naturalidade absoluta.',
    icon: Star,
  },
  {
    title: 'Implantes Dentários',
    description: 'Restauramos sua confiança com implantes de titânio de última geração e precisão.',
    icon: Anchor,
  },
  {
    title: 'Ortodontia Moderna',
    description: 'Alinhadores invisíveis e aparelhos estéticos para um sorriso alinhado com conforto.',
    icon: Grid2X2,
  },
  {
    title: 'Limpeza Avançada',
    description: 'Prevenção e cuidado profundo para manter sua saúde bucal em dia sempre.',
    icon: Droplets,
  },
  {
    title: 'Clínica Geral',
    description: 'Atendimento completo e humanizado para toda a sua família na melhor clínica.',
    icon: ShieldCheck,
  },
];

export default function Services() {
  return (
    <section id="servicos" className="py-32 sm:py-40 bg-slate-50 relative overflow-hidden">
      {/* Subtle Background Accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-sky-50/50 to-transparent z-0"></div>
      
      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-20 sm:mb-32"
        >
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-sky-500 font-bold tracking-[0.3em] text-[10px] sm:text-xs uppercase mb-6 block"
          >
            Nossas Especialidades
          </motion.span>
          <h2 className="mb-8 tracking-tight">Tratamentos <span className="italic font-serif text-sky-600 font-medium">Exclusivos</span></h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-base sm:text-lg lg:text-xl leading-relaxed font-medium opacity-80">
            Combinamos tecnologia odontológica de ponta com um olhar clínico artístico para resultados que transcendem a estética.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              whileHover={{ y: -15 }}
              className="bg-white p-10 sm:p-12 rounded-[2.5rem] sm:rounded-[3.5rem] border border-slate-100 shadow-[0_15px_50px_-20px_rgba(0,0,0,0.05)] hover:shadow-[0_40px_80px_-30px_rgba(14,165,233,0.15)] transition-all duration-700 text-left group"
            >
              <div className={`w-16 h-16 ${i % 2 === 0 ? 'bg-sky-50 text-sky-600' : 'bg-amber-50 text-amber-600'} rounded-2xl flex items-center justify-center mb-10 group-hover:bg-slate-900 group-hover:text-white transition-all duration-500 transform group-hover:rotate-6 shadow-sm`}>
                <service.icon size={28} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-800 mb-5 tracking-tight">{service.title}</h3>
              <p className="text-slate-500 text-sm sm:text-base leading-relaxed font-medium opacity-70 group-hover:opacity-100 transition-opacity duration-500">
                {service.description}
              </p>
              
              <div className="mt-10 h-1 w-12 bg-slate-100 group-hover:w-24 group-hover:bg-sky-400 transition-all duration-700"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
