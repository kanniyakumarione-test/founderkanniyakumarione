import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import logo from "../assets/logo-optimized.png";

export default function IntentPause({ onDone, ready }) {
  const [progress, setProgress] = useState(0);
  const [timerDone, setTimerDone] = useState(false);

  useEffect(() => {
    const start = Date.now();
    const duration = 900;

    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct >= 100) {
        clearInterval(interval);
        setTimerDone(true);
      }
    }, 16);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (ready && timerDone) {
      const t = setTimeout(() => onDone(), 140);
      return () => clearTimeout(t);
    }
  }, [ready, timerDone, onDone]);

  return (
    <motion.div
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050506] px-6"
    >
      {/* Minimal Modern Spotlight */}
      <div className="absolute w-80 h-80 rounded-full bg-indigo-500/15 blur-[100px] pointer-events-none" />

      <div className="relative flex flex-col items-center gap-7 w-full max-w-xs">
        {/* Modern Rounded-Square Bento Crest with Rotating Conic Border */}
        <div className="relative w-20 h-20 rounded-2xl p-[1.5px] overflow-hidden bg-white/10">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-6 bg-[conic-gradient(from_0deg,transparent_0deg,transparent_240deg,#ffffff_320deg,#6366f1_360deg)]"
          />
          <div className="relative w-full h-full rounded-[14px] bg-[#0b0b0e] flex items-center justify-center p-3">
            <img
              src={logo}
              alt="Kanniyakumari One"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Crisp Modern Typography + Progress Bar */}
        <div className="w-full space-y-3 text-center">
          <div className="flex items-center justify-between text-xs font-mono-tech text-zinc-400 px-0.5">
            <span className="tracking-wider uppercase text-white font-medium">
              Kanniyakumari One
            </span>
            <span className="tabular-nums text-zinc-300">
              {progress}%
            </span>
          </div>

          <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-indigo-500 via-white to-emerald-400 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
