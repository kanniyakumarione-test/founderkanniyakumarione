import { motion } from "framer-motion";
import { Compass, Store, Siren, Activity } from "lucide-react";

const pillars = [
  {
    icon: Store,
    tag: "01 / Directory",
    title: "Local Commerce & Listings",
    desc: "Direct digital visibility for district merchants, artisans, and local enterprises to connect effortlessly with residents and visitors.",
  },
  {
    icon: Compass,
    tag: "02 / Tourism",
    title: "Tourism & Cultural Guide",
    desc: "A curated digital guide showcasing Kanyakumari’s landmarks, coastal heritage, hospitality, and travel essentials.",
  },
  {
    icon: Siren,
    tag: "03 / Safety",
    title: "Emergency & Civic Hub",
    desc: "Instant access to verified hospital, police, and essential emergency services across the entire district.",
  },
  {
    icon: Activity,
    tag: "04 / Smart City",
    title: "Smart District Updates",
    desc: "Timely civic updates, public utilities, and community resources driving Kanyakumari’s digital transformation.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-14 sm:py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="space-y-3 max-w-xl">
            <span className="text-xs font-mono-tech uppercase tracking-widest text-indigo-400">
              Platform Vision
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
              One unified ecosystem for Kanyakumari.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 max-w-md leading-relaxed">
            Bridging citizens, local businesses, and essential district services through a fast, modern digital backbone.
          </p>
        </div>

        {/* Bento Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="bento-card p-7 sm:p-9 group flex flex-col justify-between gap-6"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all duration-300">
                    <Icon size={20} strokeWidth={1.75} />
                  </div>
                  <span className="font-mono-tech text-xs text-zinc-500">
                    {item.tag}
                  </span>
                </div>

                <div className="space-y-2.5">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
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
