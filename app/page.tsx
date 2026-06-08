"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useSound } from "@/hooks/useSound";

export default function SplashPage() {
  const router = useRouter();
  const { playSound } = useSound();
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    if (!hasInteracted) return;

    // 1. Play the iconic Netflix Tudum sound right as the text fully materializes
    const audioTimer = setTimeout(() => {
      playSound("tudum");
    }, 400);

    // 2. Route to home after the cinematic sequence finishes
    const routeTimer = setTimeout(() => {
      router.push("/home");
    }, 3800);

    return () => {
      clearTimeout(audioTimer);
      clearTimeout(routeTimer);
    };
  }, [hasInteracted, router, playSound]);

  return (
    <main className="min-h-screen bg-[#141414] flex flex-col items-center justify-center overflow-hidden relative selection:bg-red-600/30">
      {/* BACKGROUND CINEMATIC GRADIENT GLOW */}
      <div className="absolute inset-0 bg-radial-gradient from-red-900/10 via-transparent to-transparent opacity-70 pointer-events-none" />

      <AnimatePresence mode="wait">
        {!hasInteracted ? (
          /* PRE-INTRO INTERACTION GATEWAY (Ensures audio works flawlessly on iOS & Mobile) */
          <motion.button
            key="gate"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.5 }}
            onClick={() => setHasInteracted(true)}
            className="flex flex-col items-center gap-4 group z-10 cursor-pointer"
          >
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="w-20 h-20 rounded-full border border-zinc-800 bg-zinc-900/50 flex items-center justify-center text-red-600 shadow-xl group-hover:border-red-600/50 transition-colors"
            >
              <span className="text-3xl font-black tracking-tighter">N</span>
            </motion.div>
            <p className="text-zinc-500 font-mono tracking-widest text-[11px] uppercase group-hover:text-zinc-300 transition-colors">
              Click to stream special
            </p>
          </motion.button>
        ) : (
          /* THE MAIN KINETIC NETFLIX-STYLE SURPRISE REVEAL */
          <motion.div
            key="main-splash"
            className="flex flex-col items-center justify-center w-full h-full relative"
          >
            {/* Top linear progress timeline tracker */}
            <motion.div
              className="absolute top-0 left-0 h-1 bg-[#e50914] shadow-[0_0_15px_#e50914]"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 3.5, ease: "linear" }}
            />

            {/* "Happy" with a cinematic letter-spacing drop */}
            <motion.h1
              className="text-[#e50914] font-black text-center leading-none tracking-tight select-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
              style={{
                fontSize: "clamp(54px, 14vw, 140px)",
                fontFamily: "var(--font-playfair)",
              }}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
            >
              Happy
            </motion.h1>

            {/* "Birthday" timed smoothly right after */}
            <motion.h1
              className="text-white font-black text-center leading-none tracking-tight select-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
              style={{
                fontSize: "clamp(54px, 14vw, 140px)",
                fontFamily: "var(--font-playfair)",
              }}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.8,
                ease: [0.215, 0.61, 0.355, 1],
                delay: 0.25,
              }}
            >
              Birthday
            </motion.h1>

            {/* Central laser expander divider line */}
            <motion.div
              className="w-28 h-[3px] bg-[#e50914] my-8 shadow-[0_0_8px_#e50914]"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.8, ease: "easeInOut" }}
            />

            {/* Subtitle fading smoothly in */}
            <motion.p
              className="text-zinc-400 text-sm md:text-base tracking-[0.4em] uppercase select-none font-medium text-center pl-[0.4em]"
              style={{ fontFamily: "var(--font-inter)" }}
              initial={{ opacity: 0, letterSpacing: "0.2em" }}
              animate={{ opacity: 1, letterSpacing: "0.4em" }}
              transition={{ duration: 1, delay: 1.1 }}
            >
              My Love
            </motion.p>

            {/* Pulsing Core Heart Indicator */}
            <motion.p
              className="text-4xl mt-6 select-none cursor-default"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }} // Changed from [0, 1.2, 1] to just 1
              transition={{
                duration: 0.6,
                delay: 1.5,
                type: "spring",
                stiffness: 200, // Controls how tight/snappy the spring is
                damping: 10, // Lower damping = more bouncing / overshoot!
              }}
            >
              ❤️
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
