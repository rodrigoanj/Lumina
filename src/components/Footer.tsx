import { Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 pt-32 pb-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-24 mb-24 text-center lg:text-left">
          {/* Brand Column */}
          <div className="col-span-1 lg:col-span-1 flex flex-col items-center lg:items-start">
            <div className="flex items-center gap-3 mb-8 group cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center group-hover:bg-sky-600 transition-colors duration-500">
                <div className="w-4 h-4 border-2 border-sky-400 rotate-45 group-hover:border-white transition-colors duration-500"></div>
              </div>
              <span className="text-xl font-display font-bold tracking-tight text-slate-900 group-hover:text-sky-600 transition-colors">
                Lumina<span className="font-light text-sky-500">Odontologia</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs mx-auto lg:mx-0 font-medium">
              A convergência entre ciência odontológica e arte estética. Referência em sorrisos de alto padrão em São Paulo.
            </p>
          </div>

          {/* Services Column */}
          <div className="hidden sm:block">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-900 mb-10 font-display">Procedimentos</h4>
            <ul className="space-y-5 text-sm text-slate-500 font-semibold">
              <li className="hover:text-sky-600 transition-all cursor-pointer flex items-center gap-2 group">
                <div className="w-0 h-[1.5px] bg-sky-400 group-hover:w-3 transition-all"></div>
                Lentes de Contato
              </li>
              <li className="hover:text-sky-600 transition-all cursor-pointer flex items-center gap-2 group">
                <div className="w-0 h-[1.5px] bg-sky-400 group-hover:w-3 transition-all"></div>
                Harmonização Orofacial
              </li>
              <li className="hover:text-sky-600 transition-all cursor-pointer flex items-center gap-2 group">
                <div className="w-0 h-[1.5px] bg-sky-400 group-hover:w-3 transition-all"></div>
                Implantes Premium
              </li>
              <li className="hover:text-sky-600 transition-all cursor-pointer flex items-center gap-2 group">
                <div className="w-0 h-[1.5px] bg-sky-400 group-hover:w-3 transition-all"></div>
                Design de Sorriso
              </li>
            </ul>
          </div>

          {/* Opening Hours Column */}
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-900 mb-10 font-display">Horários</h4>
            <div className="space-y-6 text-sm text-slate-500 font-semibold">
              <div className="flex flex-col gap-1">
                <span className="text-slate-900 text-xs uppercase tracking-widest">Segunda a Sexta</span>
                <span>08:00 — 20:00</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-slate-900 text-xs uppercase tracking-widest">Sábados</span>
                <span>09:00 — 13:00</span>
              </div>
            </div>
          </div>

          {/* Socials Column */}
          <div className="flex flex-col items-center lg:items-start">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-900 mb-10 font-display">Conecte-se</h4>
            <div className="flex gap-5">
              <a href="#" aria-label="Instagram" className="w-14 h-14 rounded-2xl border border-slate-100 flex items-center justify-center text-slate-400 hover:text-sky-600 hover:bg-sky-50 hover:border-sky-100 transition-all shadow-sm">
                <Instagram size={22} />
              </a>
              <a href="#" aria-label="Facebook" className="w-14 h-14 rounded-2xl border border-slate-100 flex items-center justify-center text-slate-400 hover:text-sky-600 hover:bg-sky-50 hover:border-sky-100 transition-all shadow-sm">
                <Facebook size={22} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-16 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] text-slate-400 uppercase font-bold tracking-[0.2em] text-center md:text-left">
            © {new Date().getFullYear()} LUMINA ODONTOLOGIA ESTÉTICA. <span className="text-slate-300 mx-2">|</span> CRO-SP 123456
          </p>
          <div className="flex gap-12 text-[10px] text-slate-400 uppercase font-bold tracking-[0.2em]">
            <span className="hover:text-slate-900 cursor-pointer transition-colors underline underline-offset-[12px] decoration-slate-100 hover:decoration-sky-400">Privacidade</span>
            <span className="hover:text-slate-900 cursor-pointer transition-colors underline underline-offset-[12px] decoration-slate-100 hover:decoration-sky-400">Termos</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
