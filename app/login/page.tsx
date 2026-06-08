"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function LoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showBulletin, setShowBulletin] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const router = useRouter();

  async function handleSubmit() {
    if (!password || loading) return;
    setLoading(true);
    setError(false);

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (res.ok) {
        setIsUnlocked(true);
        setShowBulletin(true); // 📜 Automatically intercept and show rules bulletin on success
      } else {
        setError(true);
      }
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  function handlePortalEntry() {
    if (isUnlocked) {
      window.location.href = "/";
    } else {
      setShowBulletin(false); // Just close it if they were only previewing the rules manually
    }
  }

  return (
    <main className="min-h-screen bg-[#0d0722] flex flex-col items-center justify-center overflow-hidden relative px-4 selection:bg-pink-500 selection:text-white">
      {/* ─── RETRO ARCADE AMBIENT BACKGROUND ─── */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1345_1px,transparent_1px),linear-gradient(to_bottom,#1f1345_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-pink-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] bg-cyan-500/10 blur-[100px] rounded-full" />
      </div>

      {/* Floating Decorative Shapes */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute text-2xl filter drop-shadow-md opacity-40 select-none"
            style={{
              top: `${15 + i * 14}%`,
              left: `${10 + ((i * 23) % 80)}%`,
            }}
            animate={{
              y: [0, -15, 0],
              rotate: [0, 15, -15, 0],
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.2,
            }}
          >
            {["👾", "💖", "⚡", "🍭", "✨", "🔑"][i]}
          </motion.span>
        ))}
      </div>

      {/* ─── MAIN INTERACTIVE LOGIN PANEL ─── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", duration: 0.6, bounce: 0.2 }}
        className="w-full max-w-md bg-[#160f33] border-4 border-pink-500 rounded-[2.5rem] p-8 md:p-10 shadow-[8px_8px_0px_0px_#22d3ee] relative z-10 text-center mb-6"
      >
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-cyan-400 text-black font-black text-xs uppercase tracking-widest px-6 py-2 rounded-full border-4 border-black shadow-[4px_4px_0px_0px_#ff4b91]">
          Level 01: Identification
        </div>

        <motion.h1
          className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 text-6xl md:text-7xl font-black tracking-tighter mt-4 mb-2 drop-shadow-[0_5px_5px_rgba(0,0,0,0.5)]"
          style={{ fontFamily: "var(--font-playfair), cursive" }}
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          Her.
        </motion.h1>

        <p className="text-pink-300 font-bold tracking-wide text-sm mb-8">
          🛑 Halt! Secret clubhouse pass required! 🛑
        </p>

        <div className="space-y-5 text-left">
          <label className="block text-xs font-black uppercase tracking-wider text-cyan-300 ml-1">
            Enter the Magic Spell:
          </label>

          <div className="relative">
            <input
              type="password"
              placeholder="Hint: Your favorite person's birthday key... 😉"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              className={`w-full bg-[#231a4c] text-white placeholder-purple-400/50 font-medium border-4 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-cyan-400 transition-all shadow-inner ${
                error
                  ? "border-red-500 animate-bounce"
                  : "border-purple-900 focus:shadow-[0_0_15px_rgba(34,211,238,0.3)]"
              }`}
            />
            <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xl pointer-events-none">
              {password.length > 0 ? "🔒" : "✏️"}
            </span>
          </div>

          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-red-500/10 border-2 border-red-500 rounded-xl p-3 flex items-center gap-3"
              >
                <span className="text-xl">🚨</span>
                <p className="text-red-400 text-xs font-bold leading-tight">
                  Access Denied! Are you sure you're the true birthday princess?
                  Try again! 🤔
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            onClick={handleSubmit}
            disabled={loading || !password}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98, y: 1 }}
            className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 disabled:from-gray-700 disabled:to-gray-800 disabled:opacity-40 disabled:cursor-not-allowed text-white font-black text-sm uppercase tracking-widest py-4 px-6 rounded-2xl border-b-8 border-purple-800 shadow-[0_5px_15px_rgba(244,63,94,0.4)] transition-all relative overflow-hidden group/btn"
          >
            <div className="absolute inset-0 w-1/2 h-full bg-white/10 transform -skew-x-12 -translate-x-full group-hover/btn:animate-shine pointer-events-none" />
            <span className="flex items-center justify-center gap-2">
              {loading ? (
                <>
                  <span className="animate-spin inline-block">⏳</span>{" "}
                  Unlocking Vault...
                </>
              ) : (
                <>Come In! 🔓✨</>
              )}
            </span>
          </motion.button>
        </div>
      </motion.div>

      {/* Manual Bulletin Toggle Trigger Option */}
      {/* <motion.button
        onClick={() => {
          setError(false);
          setShowBulletin(true);
        }}
        className="z-10 text-xs font-bold text-cyan-400 hover:text-cyan-300 underline underline-offset-4 tracking-wider uppercase cursor-pointer transition-colors"
        whileHover={{ scale: 1.05 }}
      >
        View Portal Rules & Mission Log 📜
      </motion.button> */}

      {/* ─── NEW: THE PORTAL NAVIGATION RULES BULLETIN MODAL OVERLAY ─── */}
      <AnimatePresence>
        {showBulletin && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 30, opacity: 0 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="w-full max-w-lg bg-[#110a2c] border-4 border-cyan-400 rounded-[2rem] p-6 md:p-8 shadow-[0_0_30px_rgba(34,211,238,0.4)] text-left relative my-auto"
            >
              {/* Header Ribbon Stamp */}
              <div className="flex justify-between items-center border-b-4 border-purple-950 pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">📜</span>
                  <div>
                    <h2 className="text-white font-black text-xl tracking-tight uppercase">
                      Clubhouse Guidelines
                    </h2>
                    <p className="text-cyan-400 font-mono text-[10px] tracking-widest uppercase">
                      {isUnlocked
                        ? "✨ ACCESS GRANTED UNLOCKED"
                        : "🔒 PREVIEWING PROTOCOLS"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Rules and Navigation Copy Deck Section */}
              <div className="space-y-5 text-neutral-300 text-xs md:text-sm leading-relaxed max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
                {/* Section 1: How to Navigate */}
                <div className="space-y-1">
                  <h4 className="text-pink-400 font-extrabold uppercase tracking-wide flex items-center gap-2">
                    <span>🗺️</span> 01. How to Navigate
                  </h4>
                  <p className="text-neutral-400 pl-6">
                    The portal is structured sequentially into three primary
                    experiencescapes (Volumes I, II, and III). Move through them
                    in sequence from left to right for the best narrative
                    experience.
                  </p>
                </div>

                {/* Section 2: Core Ground Rules */}
                <div className="space-y-1">
                  <h4 className="text-amber-400 font-extrabold uppercase tracking-wide flex items-center gap-2">
                    <span>⚖️</span> 02. The Golden Rules
                  </h4>
                  <ul className="list-disc pl-11 space-y-1 text-neutral-400">
                    <li>
                      <strong className="text-neutral-200">No Skimming:</strong>{" "}
                      Every memory lane includes dynamic interactions—take your
                      time reading them.
                    </li>
                    <li>
                      <strong className="text-neutral-200">
                        Interactive Focus:
                      </strong>{" "}
                      Clicking photo boxes activates contextual, luxury zoom
                      adjustments.
                    </li>
                  </ul>
                </div>

                {/* Section 3: How to Finish & Win */}
                <div className="space-y-1">
                  <h4 className="text-green-400 font-extrabold uppercase tracking-wide flex items-center gap-2">
                    <span>🏆</span> 03. How to Finish & Win
                  </h4>
                  <p className="text-neutral-400 pl-6">
                    To completely complete the sequence, you must enter{" "}
                    <span className="text-green-300 font-bold">
                      Volume II: A Game For You
                    </span>
                    , beat the baseline high score by testing your core dynamic
                    relationship knowledge, collect your designated anniversary
                    coin tokens, and cash them in inside the{" "}
                    <span className="text-purple-400 font-bold">
                      Volume III Atelier
                    </span>{" "}
                    to pick and unlock your physical surprises!
                  </p>
                </div>
              </div>

              {/* Action Trigger Button Bottom Bar */}
              <div className="mt-8 pt-4 border-t-4 border-purple-950 flex flex-col sm:flex-row gap-3">
                {!isUnlocked && (
                  <button
                    onClick={() => setShowBulletin(false)}
                    className="w-full sm:w-1/3 bg-neutral-900 hover:bg-neutral-800 text-neutral-400 font-bold text-xs uppercase tracking-wider py-3 px-4 rounded-xl border border-neutral-700 transition-all"
                  >
                    Go Back
                  </button>
                )}
                <motion.button
                  onClick={handlePortalEntry}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black font-black text-xs uppercase tracking-widest py-4 px-6 rounded-xl border-b-4 border-blue-700 shadow-md transition-all text-center"
                >
                  {isUnlocked ? "Let's Go Inside! 🚀" : "Got It, Cap! 👍"}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        @keyframes shine {
          100% {
            transform: skewX(-12deg) translateX(300%);
          }
        }
        .animate-shine {
          animation: shine 0.85s ease-out;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.2);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #ff4b91;
          border-radius: 10px;
        }
      `}</style>
    </main>
  );
}
