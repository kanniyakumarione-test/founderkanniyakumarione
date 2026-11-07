import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Lenis from "lenis";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SEO from "./components/SEO";
import IntentPause from "./components/WelcomeScreen";
import portrait from "./assets/profile-optimized.jpg";
import logo from "./assets/logo-optimized.png";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const lenisRef = useRef();

  useEffect(() => {
    const criticalImages = [portrait, logo];
    let loadedCount = 0;
    criticalImages.forEach((src) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === criticalImages.length) setImagesLoaded(true);
      };
      if (img.complete) img.onload();
    });

    if (!loading) {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        smoothWheel: true,
      });

      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
      lenisRef.current = lenis;

      return () => lenis.destroy();
    }
  }, [loading]);

  return (
    <>
      <SEO />
      {/* Silicon Valley Ambient Backdrop */}
      <div className="tech-grid-bg" />
      <div className="ambient-glow-1" />
      <div className="ambient-glow-2" />

      <AnimatePresence mode="wait">
        {loading ? (
          <IntentPause 
            key="welcome" 
            ready={imagesLoaded} 
            onDone={() => setLoading(false)} 
          />
        ) : (
          <motion.div 
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 text-slate-100 selection:bg-[#38bdf8] selection:text-[#07090e]"
          >
            <Navbar />
            <main>
              <Hero />
              <About />
              <Contact />
              <Footer />
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
