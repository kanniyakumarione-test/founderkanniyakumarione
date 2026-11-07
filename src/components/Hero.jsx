import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles, ShieldCheck, MapPin, Globe } from "lucide-react";
import portrait from "../assets/profile-optimized.jpg";

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="pt-32 md:pt-44 pb-20 md:pb-28 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Executive Typography & Badges */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-8 text-center lg:text-left"
          >
            {/* Tech Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-xs font-semibold tracking-wider uppercase mono-accent shadow-[0_0_15px_rgba(56,189,248,0.15)]">
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
              Founder & Chief Executive Officer
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.05]">
              Architecting the <br />
              <span className="bg-gradient-to-r from-white via-slate-200 to-sky-400 bg-clip-text text-transparent">
                Digital Infrastructure
              </span> <br />
              of Kanyakumari.
            </h1>

            {/* Executive Bio */}
            <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              I’m <strong className="text-white font-semibold">Roshinth Sojan</strong>. Leading the design and deployment of 
              <span className="text-sky-300"> Kanniyakumari One</span> — uniting local commerce, municipal resources, tourism, and smart connectivity into one modern district-scale ecosystem.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="https://www.kanniyakumarione.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-executive-primary w-full sm:w-auto"
              >
                <span>Launch Official Portal</span>
                <ArrowUpRight size={18} />
              </a>
              <button
                onClick={() => scrollTo("about")}
                className="btn-executive-ghost w-full sm:w-auto"
              >
                District Vision
              </button>
              <button
                onClick={() => scrollTo("contact")}
                className="btn-executive-ghost w-full sm:w-auto"
              >
                Connect With Me
              </button>
            </div>

            {/* High-Tech Metric Counters */}
            <div className="grid grid-cols-3 gap-6 pt-10 border-t border-white/10 max-w-xl mx-auto lg:mx-0">
              <div className="space-y-1">
                <div className="text-2xl sm:text-3xl font-bold text-white mono-accent tracking-tight">
                  500+
                </div>
                <div className="text-[11px] uppercase tracking-wider text-slate-400 font-medium">
                  Verified Listings
                </div>
              </div>
              <div className="space-y-1 border-x border-white/10 px-4">
                <div className="text-2xl sm:text-3xl font-bold text-sky-400 mono-accent tracking-tight">
                  100%
                </div>
                <div className="text-[11px] uppercase tracking-wider text-slate-400 font-medium">
                  District Coverage
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl sm:text-3xl font-bold text-emerald-400 mono-accent tracking-tight">
                  10k+
                </div>
                <div className="text-[11px] uppercase tracking-wider text-slate-400 font-medium">
                  Connected Users
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Executive Portrait with Titanium Glass Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative max-w-md mx-auto w-full"
          >
            {/* Tech Framing Box */}
            <div className="relative rounded-3xl p-2 bg-gradient-to-b from-sky-500/20 via-white/5 to-transparent border border-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)]">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-slate-900">
                <img
                  src={portrait}
                  alt="Roshinth Sojan - Founder & CEO"
                  className="w-full h-full object-cover object-top filter contrast-[1.05] brightness-95 hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07090e] via-transparent to-transparent opacity-80" />
                
                {/* Overlay Badge */}
                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/15 text-[11px] font-medium text-slate-200">
                  <MapPin size={12} className="text-sky-400" />
                  Kanyakumari, TN, IN
                </div>

                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-slate-950/70 backdrop-blur-md border border-white/10">
                  <p className="text-xs text-sky-400 font-semibold uppercase tracking-wider mono-accent">
                    Executive Mission
                  </p>
                  <p className="text-sm font-medium text-white/95 mt-1 leading-snug">
                    Unifying our district’s heritage, citizens, and commerce through seamless digital innovation.
                  </p>
                </div>
              </div>
            </div>

            {/* Glowing Corner Accents */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-sky-500/20 blur-2xl pointer-events-none" />
            <div className="absolute -bottom-4 -left-4 w-28 h-28 bg-blue-600/20 blur-2xl pointer-events-none" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
