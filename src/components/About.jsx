import { motion } from "framer-motion";
import { Compass, Store, Siren, Activity, CheckCircle2 } from "lucide-react";

const pillars = [
  {
    icon: Store,
    tag: "Commercial Gateway",
    title: "Local Commerce & Listings",
    desc: "Direct integration for district merchants, artisans, and registered enterprises to establish transparent digital presence.",
  },
  {
    icon: Compass,
    tag: "Tourism Architecture",
    title: "Tourism & Cultural Heritage",
    desc: "An intelligent, curated district guide highlighting landmarks, hospitality destinations, and regional heritage for global travelers.",
  },
  {
    icon: Siren,
    tag: "Civic Safety",
    title: "Emergency & Municipal Hub",
    desc: "Instant verified directory of emergency services, healthcare facilities, police networks, and municipal contact lines.",
  },
  {
    icon: Activity,
    tag: "Smart District",
    title: "Smart Infrastructure",
    desc: "Real-time updates, local civic news, public initiatives, and utility guides driving Kanyakumari into a connected smart region.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 md:mb-20">
          <div className="space-y-4 max-w-2xl">
            <div className="executive-pill">
              Strategic Vision
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              A Unified Digital Ecosystem for Kanyakumari.
            </h2>
          </div>
          <p className="text-slate-300 text-base sm:text-lg max-w-lg leading-relaxed">
            Eliminating fragmentation across local services by developing a trusted, high-performance central backbone that serves every resident and visitor.
          </p>
        </div>

        {/* 4 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="titan-card p-8 sm:p-10 flex flex-col justify-between group"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-400/20 flex items-center justify-center text-sky-400 group-hover:scale-110 group-hover:bg-sky-500/20 transition-all duration-300">
                      <Icon size={24} />
                    </div>
                    <span className="text-[11px] font-mono tracking-wider text-slate-400 uppercase">
                      Pillar 0{idx + 1}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-semibold text-sky-400 uppercase tracking-wider mono-accent">
                      {item.tag}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:text-sky-300 transition-colors">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
