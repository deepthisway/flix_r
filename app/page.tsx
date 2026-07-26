"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useSound } from "@/hooks/useSound";

// ─── AMBIENT KINETIC LIGHT CORES ─────────────────────────────
function AmbientAtmosphere() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <div className="absolute inset-0 bg-[#060606]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(251,113,133,0.03)_0%,transparent_60%)]" />

      {/* Slow, drifting luxury candle-glow orbs */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          opacity: [0.15, 0.25, 0.15],
          scale: [1, 1.05, 1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-amber-900/10 blur-[120px]"
      />
      <motion.div
        animate={{
          y: [0, 20, 0],
          opacity: [0.1, 0.2, 0.1],
          scale: [1.05, 0.95, 1.05],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-rose-900/10 blur-[140px]"
      />
    </div>
  );
}

export default function SplashPage() {
  const router = useRouter();
  const { playSound } = useSound();
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    if (!hasInteracted) return;

    // Play the audio cue as the master elements begin their reveal sweep
    const audioTimer = setTimeout(() => {
      // Pro-tip: A deep cinematic sub-bass swell or chime fits beautifully here!
      playSound("tudum");
    }, 600);

    // Smooth handoff transition timing directly into the home atelier
    const routeTimer = setTimeout(() => {
      router.push("/home");
    }, 5500);

    return () => {
      clearTimeout(audioTimer);
      clearTimeout(routeTimer);
    };
  }, [hasInteracted, router, playSound]);

  return (
    <main className="min-h-screen bg-[#060606] flex flex-col items-center justify-center overflow-hidden relative selection:bg-rose-200/20 text-white">
      <AmbientAtmosphere />

      <AnimatePresence mode="wait">
        {!hasInteracted ? (
          /* LUXURY ENTRY GATEWAY (Ensures clean mobile audio authorization) */
          <motion.button
            key="gate"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, filter: "blur(8px)" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setHasInteracted(true)}
            className="flex flex-col items-center gap-6 z-10 cursor-pointer group"
          >
            <div className="relative flex items-center justify-center">
              {/* Outer pulsing ring highlight */}
              <motion.div
                animate={{ scale: [1, 1.06, 1], opacity: [0.2, 0.4, 0.2] }}
                transition={{
                  repeat: Infinity,
                  duration: 3,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 rounded-full border border-amber-200/30 blur-xs"
              />
              <div className="w-24 h-24 rounded-full border border-white/[0.06] bg-neutral-950/40 backdrop-blur-md flex items-center justify-center text-amber-200 shadow-2xl group-hover:border-amber-200/30 transition-all duration-500 transform group-hover:scale-[1.03]">
                <span className="text-xl font-light tracking-widest font-serif pl-1">
                  ✦
                </span>

              </div>
            </div>

            <div className="space-y-1 text-center">
              <p className="text-neutral-400 font-light tracking-[0.4em] text-[10px] uppercase group-hover:text-neutral-200 transition-colors duration-500">
                An Invitation on July 27th
              </p>
              <p className="text-neutral-600 font-light tracking-[0.2em] text-[9px] uppercase">
                Click to step inside
              </p>
            </div>
          </motion.button> 
        ) : (
          /* HIGH-END CINEMATIC EDITORIAL TITLES */
          <motion.div
            key="main-splash"
            className="flex flex-col items-center justify-center w-full h-full relative z-10 px-6"
          >
            {/* Micro-Thin Premium Light-Beam Progress Track */}
            <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-white/[0.02]">
              <motion.div
                className="h-full bg-gradient-to-r from-transparent via-amber-200/60 to-transparent shadow-[0_0_12px_rgba(253,224,71,0.5)]"
                initial={{ width: "0%", left: "50%", x: "-50%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 4.2, ease: "easeInOut" }}
              />
            </div>

            <div className="space-y-2 text-center">
              {/* Header Label Ribbon */}
              <motion.p
                initial={{ opacity: 0, letterSpacing: "0.2em", y: 10 }}
                animate={{ opacity: 1, letterSpacing: "0.4em", y: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="text-rose-300 text-[9px] font-semibold tracking-[0.4em] uppercase mb-4 block pl-[0.4em]"
              >
                A Private Collection
              </motion.p>

              {/* Main Presentation Typography Stack */}
              <div className="overflow-hidden py-2">
                <motion.h1
                  style={{ fontFamily: "var(--font-playfair), serif" }}
                  className="text-white font-extralight text-center leading-tight tracking-[0.05em]"
                  initial={{ opacity: 0, y: 60 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 1.4,
                    ease: [0.16, 1, 0.3, 1],
                    delay: 0.2,
                  }}
                >
                  My little effort
                </motion.h1>
              </div>

              <div className="overflow-hidden py-1">
                <motion.h1
                  style={{ fontFamily: "var(--font-playfair), serif" }}
                  className="bg-gradient-to-r from-rose-300 via-amber-200 to-purple-300 bg-clip-text text-transparent italic font-light text-center leading-none tracking-normal"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 1.4,
                    ease: [0.16, 1, 0.3, 1],
                    delay: 0.5,
                  }}
                >
                  to make your day thoda special...
                </motion.h1>
              </div>
            </div>

            {/* Ultra-Delicate Gold Geometric Divider */}
            <div className="relative my-10 flex items-center justify-center w-32">
              <motion.div
                className="h-[0.5px] bg-gradient-to-r from-transparent via-white/20 to-transparent w-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.5, delay: 1, ease: "easeInOut" }}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.4, duration: 0.6 }}
                className="absolute w-1 h-1 rotate-45 bg-amber-200/70 shadow-[0_0_8px_rgba(253,224,71,0.8)]"
              />
            </div>

            {/* Editorial Footer Subtext Credit line */}
            <motion.p
              className="text-neutral-500 text-[10px] tracking-[0.5em] uppercase select-none font-light text-center pl-[0.5em]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ duration: 1.5, delay: 1.6 }}
            >
              EST. 2026 • VOLUME I
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Font Adaptations Overrides */}
      <style jsx global>{`
        h1 {
          font-size: clamp(40px, 10vw, 90px) !important;
        }
        body {
          background-color: #060606;
        }
      `}</style>
    </main>
  );
}
