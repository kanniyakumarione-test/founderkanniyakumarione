import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, Compass, Home, Mail } from "lucide-react";
import logo from "../assets/logo-optimized.png";

const sections = [
  { label: "Overview", id: "home", icon: Home },
  { label: "Vision", id: "about", icon: Compass },
  { label: "Contact", id: "contact", icon: Mail },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const allSections = sections;
      const activeSection = allSections.find((s) => {
        const el = document.getElementById(s.id);
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.top <= 250 && r.bottom >= 250;
      });
      if (activeSection) setActive(activeSection.id);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "py-3 bg-[#07090e]/85 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
            : "py-5 sm:py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 flex items-center justify-between">
          
          {/* Brand Logo */}
          <div
            onClick={() => scrollTo("home")}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative h-9 w-9 rounded-xl p-1 bg-white/5 border border-white/10 group-hover:border-[#38bdf8]/40 transition-colors">
              <img src={logo} alt="Kanniyakumari One" className="h-full w-full object-contain" />
              <div className="absolute inset-0 bg-[#38bdf8]/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold tracking-tight text-white group-hover:text-[#38bdf8] transition-colors leading-none">
                Kanniyakumari One
              </span>
              <span className="text-[10px] tracking-wider uppercase text-slate-400 mono-accent mt-0.5">
                Executive Portal
              </span>
            </div>
          </div>

          {/* Desktop Nav Controls */}
          <div className="hidden md:flex items-center gap-8">
            <nav className="flex items-center gap-1 p-1 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md">
              {sections.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-300 ${
                    active === item.id
                      ? "bg-[#38bdf8]/15 text-[#38bdf8] border border-[#38bdf8]/30 shadow-[0_0_12px_rgba(56,189,248,0.25)]"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <a
              href="https://www.kanniyakumarione.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold tracking-wide bg-gradient-to-r from-sky-500/20 to-blue-600/20 border border-sky-400/30 text-sky-300 hover:border-sky-400 hover:text-white transition-all shadow-[0_0_20px_rgba(56,189,248,0.15)]"
            >
              Live Portal
              <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Modern Floating Toggle for Mobile */}
          <div className="flex md:hidden items-center gap-2.5">
            <a
              href="https://www.kanniyakumarione.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 border border-sky-400/30 text-sky-300 inline-flex items-center gap-1"
            >
              Portal <ArrowUpRight size={12} />
            </a>

            <button
              className="text-white p-2 rounded-xl bg-white/5 border border-white/10 hover:border-sky-400/40 transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Navigation"
            >
              {isOpen ? <X size={20} className="text-[#38bdf8]" /> : <Menu size={20} />}
            </button>
          </div>

        </div>

        {/* Premium Floating Glass Sheet for Mobile */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="md:hidden mx-4 mt-3 rounded-2xl bg-[#0c1017]/95 backdrop-blur-2xl border border-white/10 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
            >
              <div className="flex flex-col gap-2">
                {sections.map((item) => {
                  const Icon = item.icon;
                  const isActive = active === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => scrollTo(item.id)}
                      className={`flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                        isActive
                          ? "bg-sky-500/15 text-[#38bdf8] border border-sky-400/30 shadow-[0_0_15px_rgba(56,189,248,0.15)]"
                          : "text-slate-300 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      <Icon size={18} className={isActive ? "text-[#38bdf8]" : "text-slate-500"} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}

                <div className="pt-3 mt-1 border-t border-white/10">
                  <a
                    href="https://www.kanniyakumarione.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-semibold tracking-wide btn-executive-primary"
                  >
                    <span>Launch kanniyakumarione.com</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
