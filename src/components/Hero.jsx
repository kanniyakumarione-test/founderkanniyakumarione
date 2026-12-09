import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import portrait from "../assets/profile-optimized.jpg";

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="pt-20 sm:pt-28 pb-12 sm:pb-16 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Modern Bento Grid Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
          
          {/* Main Hero Bento Tile (Left 7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bento-card p-7 sm:p-11 flex flex-col justify-between gap-8"
          >
            <div className="space-y-6">
              {/* Live Founder Pill */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-zinc-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Founder & CEO · Kanniyakumari One</span>
              </div>

              {/* Bold Tight-Tracked Modern Headline */}
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.65rem] font-extrabold text-white leading-[1.04]">
                Connecting{" "}
                <span className="bg-gradient-to-r from-white via-zinc-300 to-zinc-500 bg-clip-text text-transparent">
                  Kanyakumari’s
                </span>{" "}
                Digital Future.
              </h1>

              {/* Concise Modern Bio */}
              <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-xl">
                I’m <span className="text-white font-medium">Roshinth Sojan</span>. Building{" "}
                <span className="text-white font-medium">Kanniyakumari One</span> — the district’s unified digital hub for local businesses, tourism, and essential civic connectivity.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://www.kanniyakumarione.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-modern-solid w-full sm:w-auto"
              >
                <span>Visit Official Portal</span>
                <ArrowUpRight size={16} />
              </a>
              <button
                onClick={() => scrollTo("about")}
                className="btn-modern-ghost w-full sm:w-auto"
              >
                Our Vision
              </button>
              <button
                onClick={() => scrollTo("contact")}
                className="btn-modern-ghost w-full sm:w-auto"
              >
                Get in Touch
              </button>
            </div>
          </motion.div>

          {/* Portrait Bento Tile (Right 5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 bento-card p-6 sm:p-8 flex flex-col items-center justify-between gap-6 text-center"
          >
            {/* Top Row: Location & Status */}
            <div className="w-full flex items-center justify-between">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-medium text-zinc-300">
                <MapPin size={12} className="text-emerald-400" />
                <span>Kanyakumari, IN</span>
              </div>
              <span className="font-mono-tech text-[11px] text-zinc-400 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10">
                FOUNDER
              </span>
            </div>

            {/* Medium Circular Portrait with Halo Ring */}
            <div className="relative my-2">
              <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-indigo-500/25 via-white/10 to-emerald-400/25 blur-xl opacity-75 pointer-events-none" />
              <div className="relative w-44 h-44 sm:w-48 sm:h-48 rounded-full p-1.5 bg-gradient-to-b from-white/25 via-white/10 to-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
                <div className="w-full h-full rounded-full overflow-hidden bg-zinc-900 border border-white/10">
                  <img
                    src={portrait}
                    alt="Roshinth Sojan - Founder & CEO of Kanniyakumari One"
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <span
                  title="Active"
                  className="absolute bottom-3 right-3 h-4 w-4 rounded-full bg-emerald-400 border-[3px] border-[#0b0b0e] shadow-md"
                />
              </div>
            </div>

            {/* Bottom Identity Block */}
            <div className="w-full pt-4 border-t border-white/10 flex items-center justify-between text-left">
              <div>
                <p className="font-display text-lg font-bold text-white leading-tight">
                  Roshinth Sojan
                </p>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Founder & Chief Executive Officer
                </p>
              </div>
              <span className="text-[11px] font-mono-tech text-emerald-400 bg-emerald-500/10 border border-emerald-400/20 px-2.5 py-1 rounded-full">
                KK ONE
              </span>
            </div>
          </motion.div>

          {/* Bottom Metric Bento Row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 bento-card p-6 flex items-center justify-between"
          >
            <div>
              <p className="font-display text-3xl sm:text-4xl font-bold text-white">500+</p>
              <p className="text-xs text-zinc-400 mt-1">Verified Local Listings</p>
            </div>
            <span className="text-[11px] font-mono-tech px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300">
              DIRECTORY
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 bento-card p-6 flex items-center justify-between"
          >
            <div>
              <p className="font-display text-3xl sm:text-4xl font-bold text-white">100%</p>
              <p className="text-xs text-zinc-400 mt-1">District Coverage</p>
            </div>
            <span className="text-[11px] font-mono-tech px-2.5 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/25 text-indigo-300">
              NETWORK
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 bento-card p-6 flex items-center justify-between"
          >
            <div>
              <p className="font-display text-3xl sm:text-4xl font-bold text-white">10k+</p>
              <p className="text-xs text-zinc-400 mt-1">Monthly Community Reach</p>
            </div>
            <span className="text-[11px] font-mono-tech px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/25 text-emerald-300">
              ACTIVE
            </span>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
