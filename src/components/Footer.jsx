import { ArrowUpRight, Globe, Shield } from "lucide-react";
import logo from "../assets/logo-optimized.png";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 pt-16 pb-12 bg-[#05070a]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          
          {/* Identity */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <img src={logo} alt="Logo" className="h-8 w-8 object-contain" />
              <span className="text-xl font-bold text-white tracking-tight">
                Kanniyakumari One
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Official executive office of Roshinth Sojan, Founder & CEO. Building the smart, connected digital future of Kanyakumari District.
            </p>
          </div>

          {/* Quick Direct Nav Links */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-300 mono-accent">
              Official Channels
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="https://www.kanniyakumarione.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-sky-400 inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Main District Portal</span>
                  <ArrowUpRight size={14} />
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/roshinth-sojan-846880264/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-sky-400 inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Founder LinkedIn</span>
                  <ArrowUpRight size={14} />
                </a>
              </li>
              <li>
                <a
                  href="mailto:kanniyakumarione@gmail.com"
                  className="text-slate-400 hover:text-sky-400 inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Direct Correspondence</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Regional HQ */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-300 mono-accent">
              Location
            </p>
            <p className="text-sm text-slate-400">
              Kanyakumari District, Tamil Nadu, India
            </p>
          </div>

        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400 text-center sm:text-left">
          <p className="whitespace-nowrap">© {currentYear} Kanniyakumari One. All rights reserved.</p>
          <p className="mono-accent text-[11px] sm:text-xs">
            District Digital Transformation
          </p>
        </div>
      </div>
    </footer>
  );
}
