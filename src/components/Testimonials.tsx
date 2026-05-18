import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Ana Carolina Santos',
    role: 'Empresária',
    content: 'A experiência na Lumina foi transformadora. Minhas facetas de porcelana ficaram impecáveis e super naturais. Recomendo a todos!',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop',
    rating: 5,
  },
  {
    name: 'Roberto Miller',
    role: 'Arquiteto',
    content: 'O nível de tecnologia e cuidado com o paciente é impressionante. Fiz um implante e o processo foi indolor e rápido.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop',
    rating: 5,
  },
  {
    name: 'Juliana Paes',
    role: 'Advogada',
    content: 'Ambiente maravilhoso, atendimento nota mil. Me senti muito segura durante todo o tratamento ortodôntico.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-32 sm:py-48 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-sky-100/50 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-24"
        >
          <motion.span 
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            whileInView={{ opacity: 1, letterSpacing: "0.3em" }}
            viewport={{ once: true }}
            className="text-sky-500 font-bold text-[10px] sm:text-xs uppercase mb-8 block"
          >
            Voz do Paciente
          </motion.span>
          <h2 className="mb-8 tracking-tight">Relatos de <span className="italic font-serif text-sky-600 font-medium">confiança</span></h2>
          <p className="text-slate-500 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-medium opacity-80">
            A satisfação absoluta de nossos pacientes é a métrica mais valiosa de nosso compromisso com a excelência.
          </p>
        </motion.div>
 
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className={`p-10 sm:p-12 rounded-[2.5rem] sm:rounded-[3.5rem] relative group border border-slate-100 transition-all duration-700 hover:-translate-y-4 hover:shadow-2xl ${
                i === 1 ? 'bg-sky-600 text-white shadow-[0_30px_60px_-15px_rgba(2,132,199,0.3)]' : 'bg-white text-slate-800'
              }`}
            >
              <Quote className={`absolute top-10 right-10 ${i === 1 ? 'text-white/20' : 'text-slate-100'} group-hover:scale-125 transition-transform duration-700`} size={48} />
              
              <div className="flex items-center gap-1.5 mb-10">
                {[...Array(item.rating)].map((_, starI) => (
                  <Star key={starI} size={14} className={i === 1 ? 'fill-white text-white' : 'fill-sky-500 text-sky-500'} />
                ))}
              </div>
 
              <p className={`mb-12 text-sm sm:text-base italic leading-[1.8] font-medium opacity-90 ${i === 1 ? 'text-white' : 'text-slate-600'}`}>
                "{item.content}"
              </p>
 
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className={`absolute -inset-1 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity ${i === 1 ? 'bg-white' : 'bg-sky-400'}`}></div>
                  <img
                    src={item.image}
                    alt={item.name}
                    className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 shadow-sm ${i === 1 ? 'border-sky-400/50' : 'border-white'}`}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <p className={`text-sm sm:text-base font-bold ${i === 1 ? 'text-white' : 'text-slate-900'}`}>{item.name}</p>
                  <p className={`text-[10px] sm:text-[11px] uppercase tracking-widest font-bold opacity-60 ${i === 1 ? 'text-white' : 'text-slate-500'}`}>{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
