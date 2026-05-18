import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contato" className="py-32 sm:py-48 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 overflow-hidden">
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center w-full"
          >
            <motion.span 
              initial={{ opacity: 0, letterSpacing: "0.5em" }}
              whileInView={{ opacity: 1, letterSpacing: "0.3em" }}
              viewport={{ once: true }}
              className="text-sky-500 font-bold text-[10px] sm:text-xs uppercase mb-8 block"
            >
              Consultas & Localização
            </motion.span>
            <h2 className="mb-10 tracking-tight">Agende sua <span className="italic font-serif text-sky-600 font-medium">visita</span></h2>
            <p className="text-slate-500 text-base sm:text-lg mb-20 max-w-2xl leading-relaxed font-medium opacity-80">
              Situada no coração do distrito financeiro, nossa clínica oferece o mais alto padrão de conforto, privacidade e conveniência para sua experiência odontológica.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 mb-20 w-full">
              {[
                { icon: MapPin, title: "Localização", info: "Av. Faria Lima, 4500\nItaim Bibi, SP" },
                { icon: Phone, title: "Telefone", info: "(11) 99999-9999\n(11) 4004-0000" },
                { icon: Mail, title: "Email", info: "contato@lumina.com.br" }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col items-center group cursor-default"
                >
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 text-sky-600 group-hover:bg-sky-600 group-hover:text-white transition-all duration-500 shadow-sm">
                    <item.icon size={30} />
                  </div>
                  <p className="font-bold text-slate-900 mb-3 uppercase text-[10px] tracking-[0.2em]">{item.title}</p>
                  <p className="text-slate-500 text-sm leading-relaxed whitespace-pre-line font-medium">{item.info}</p>
                </motion.div>
              ))}
            </div>

            <div className="flex gap-6 mb-4">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -5, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-14 h-14 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center text-slate-400 hover:text-sky-600 hover:shadow-lg transition-all"
                >
                  <Icon size={24} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Cinematic Map Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-24 sm:mt-32 w-full h-[400px] sm:h-[600px] rounded-[3rem] sm:rounded-[5rem] overflow-hidden grayscale contrast-125 hover:grayscale-0 transition-all duration-1000 shadow-3xl relative group"
        >
          <div className="absolute inset-0 bg-sky-900/10 pointer-events-none group-hover:opacity-0 transition-opacity duration-1000"></div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.7766023537233!2d-46.685361323864506!3d-23.57602306148383!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce5744cb89797d%3A0xe54d6db8a104068c!2sAv.%20Brig.%20Faria%20Lima%2C%204500%20-%20Itaim%20Bibi%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2004538-132!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
}
