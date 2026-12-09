import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Compass, Home, Mail } from "lucide-react";
import logo from "../assets/logo-optimized.png";

const sections = [
  { label: "Overview", id: "home", icon: Home },
  { label: "Vision", id: "about", icon: Compass },
  { label: "Contact", id: "contact", icon: Mail },
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0;
      setScrollPct(pct);

      const activeSection = sections.find((s) => {
        const el = document.getElementById(s.id);
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.top <= 280 && r.bottom >= 200;
      });
      if (activeSection) setActive(activeSection.id);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* 1. Minimal Top Corner HUD (Zero full-width bar) */}
      <div className="fixed top-4 sm:top-6 left-4 sm:left-6 right-4 sm:right-6 z-40 flex items-center justify-between pointer-events-none">
        {/* Left Identity Capsule */}
        <button
          onClick={() => scrollTo("home")}
          className="pointer-events-auto flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 rounded-full bg-[#0b0b0e]/75 backdrop-blur-xl border border-white/10 hover:border-white/25 transition-all shadow-[0_8px_30px_rgba(0,0,0,0.6)] group"
        >
          <div className="h-7 w-7 rounded-full bg-white/5 border border-white/10 p-1 flex items-center justify-center">
            <img src={logo} alt="Kanniyakumari One" className="h-full w-full object-contain" />
          </div>
          <span className="font-display text-xs sm:text-sm font-bold tracking-tight text-white">
            Kanniyakumari One
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 pl-2 border-l border-white/10 text-[10px] font-mono-tech text-zinc-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            CEO
          </span>
        </button>

        {/* Right Live Scroll Telemetry + Quick Portal */}
        <div className="pointer-events-auto flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0b0b0e]/75 backdrop-blur-xl border border-white/10 text-[11px] font-mono-tech text-zinc-400">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
            <span className="tabular-nums text-white">{String(scrollPct).padStart(2, "0")}%</span>
          </div>

          <a
            href="https://www.kanniyakumarione.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-black text-xs font-semibold hover:bg-zinc-200 transition-all shadow-[0_8px_24px_rgba(255,255,255,0.2)]"
          >
            <span>Portal</span>
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>

      {/* 2. Bottom Floating Spatial Command Dock (Thumb-first on Mobile & Desktop) */}
      <nav
        aria-label="Primary Navigation"
        className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 w-fit max-w-[calc(100vw-24px)]"
      >
        <div className="flex items-center gap-1 sm:gap-1.5 p-1.5 rounded-full bg-[#0d0d11]/85 backdrop-blur-2xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.04)]">
          
          {/* Mini Scroll Progress Ring */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            title="Back to top"
            className="relative h-9 w-9 shrink-0 rounded-full bg-white/[0.04] flex items-center justify-center group"
          >
            <svg className="w-9 h-9 -rotate-90" viewBox="0 0 36 36">
              <circle
                cx="18"
                cy="18"
                r="14"
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="2"
              />
              <circle
                cx="18"
                cy="18"
                r="14"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2"
                strokeDasharray="88"
                strokeDashoffset={88 - (88 * scrollPct) / 100}
                strokeLinecap="round"
                className="transition-all duration-150"
              />
            </svg>
            <span className="absolute text-[9px] font-mono-tech text-zinc-300 group-hover:text-white">
              ↑
            </span>
          </button>

          <div className="w-[1px] h-5 bg-white/10 mx-0.5" />

          {/* Magnetic Dock Section Switcher */}
          <div className="flex items-center gap-1">
            {sections.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`relative flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                    isActive ? "text-black" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="spatial-dock-pill"
                      className="absolute inset-0 rounded-full bg-white shadow-[0_2px_12px_rgba(255,255,255,0.3)] -z-10"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <Icon size={14} strokeWidth={2} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

        </div>
      </nav>
    </>
  );
}
