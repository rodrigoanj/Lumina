import { motion } from 'motion/react';

const transformations = [
  {
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1974&auto=format&fit=crop',
    title: 'Transformação Total',
    subtitle: 'Facetas de Porcelana',
  },
  {
    image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=1932&auto=format&fit=crop',
    title: 'Harmonização Dental',
    subtitle: 'Correção de Sorriso Gengival',
  },
  {
    image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=2070&auto=format&fit=crop',
    title: 'Estética Superior',
    subtitle: 'Alinhadores Invisíveis',
  },
];

export default function Transformations() {
  return (
    <section id="resultados" className="py-32 sm:py-48 bg-slate-900 overflow-hidden relative">
      {/* Cinematic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-sky-500/0 via-sky-500/20 to-sky-500/0"></div>
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-sky-500/0 via-sky-500/20 to-sky-500/0"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        <div className="mb-20 sm:mb-32 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl lg:mx-0 mx-auto"
          >
            <motion.span 
              initial={{ opacity: 0, letterSpacing: "0.5em" }}
              whileInView={{ opacity: 1, letterSpacing: "0.3em" }}
              viewport={{ once: true }}
              className="text-sky-400 font-bold text-[10px] sm:text-xs uppercase mb-8 block"
            >
              Transformações Reais
            </motion.span>
            <h2 className="mb-8 tracking-tight text-white">
              O Poder da <span className="italic font-serif text-sky-400 font-medium">Excelência Oral</span>
            </h2>
            <p className="text-slate-400 text-base sm:text-lg lg:text-xl leading-relaxed font-medium">
              Explore nossa galeria de resultados onde a ciência da odontologia encontra a sensibilidade da arte.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-12">
          {transformations.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] sm:rounded-[4rem] group-hover:rounded-[2.5rem] transition-all duration-1000 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent flex flex-col justify-end p-10 sm:p-12 opacity-90 group-hover:opacity-100 transition-opacity duration-1000">
                  <motion.h4 
                    className="text-white font-display text-2xl sm:text-3xl lg:text-4xl mb-3 tracking-tight transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700 font-medium"
                  >
                    {item.title}
                  </motion.h4>
                  <p className="text-sky-400 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700 delay-100">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-20 sm:mt-32 flex justify-center"
        >
          <div className="w-px h-24 bg-gradient-to-b from-sky-500/50 to-transparent"></div>
        </motion.div>
      </div>
    </section>
  );
}
