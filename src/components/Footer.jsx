import { ArrowUpRight } from "lucide-react";
import logo from "../assets/logo-optimized.png";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 pt-12 pb-24 sm:pb-28 bg-[#050506]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/10">
          
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <img src={logo} alt="Kanniyakumari One" className="h-7 w-7 object-contain" />
              <span className="font-display text-lg font-bold text-white">
                Kanniyakumari One
              </span>
            </div>
            <p className="text-xs text-zinc-400">
              Roshinth Sojan · Founder & CEO · Kanyakumari, Tamil Nadu
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-zinc-400">
            <a
              href="https://www.kanniyakumarione.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white inline-flex items-center gap-1 transition-colors"
            >
              <span>Main Portal</span>
              <ArrowUpRight size={13} />
            </a>
            <a
              href="https://www.linkedin.com/in/roshinth-sojan-846880264/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white inline-flex items-center gap-1 transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={13} />
            </a>
            <a
              href="mailto:kanniyakumarione@gmail.com"
              className="hover:text-white transition-colors"
            >
              Email
            </a>
          </div>

        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <p className="whitespace-nowrap">© {currentYear} Kanniyakumari One. All rights reserved.</p>
          <p className="font-mono-tech text-[11px] whitespace-nowrap">
            Kanyakumari District, India
          </p>
        </div>
      </div>
    </footer>
  );
}
