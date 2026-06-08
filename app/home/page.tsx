"use client";

import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const sections = [
  {
    id: "memories",
    title: "Our Sweet Memories",
    tagline: "An Eternal Collection • Vol. I",
    description:
      "Every place, every breathtaking moment, every us. Revisit the curated chapters that defined our beautiful journey.",
    emoji: "💖",
    bgGradient: "from-rose-950/50 via-neutral-950/80 to-neutral-950/95",
    bgImage: "/media/mix/hero.jpg", // 💡 Add your preferred background image path here
    accent: "#fda4af",
    href: "/memories",
    volume: "VOLUME I",
  },
  {
    id: "game",
    title: "A Game For You",
    tagline: "Interactive • Bespoke Experience",
    description:
      "How intimately do you know our story? Put your heart and memory to the test to unlock your high score.",
    emoji: "✨",
    bgGradient: "from-amber-950/40 via-neutral-950/80 to-neutral-950/95",
    bgImage: "/media/delhi/hero.jpg", // 💡 Add your preferred background image path here
    accent: "#fde047",
    href: "/game",
    volume: "VOLUME II",
  },
  {
    id: "gifts",
    title: "The Birthday Atelier",
    tagline: "Exclusive Rewards • Just For You",
    description:
      "Spend your earned tokens to exchange for premium surprises, hidden love letters, and real-world treats.",
    emoji: "🎁",
    bgGradient: "from-purple-950/50 via-neutral-950/80 to-neutral-950/95",
    bgImage: "/media/kasauli/hero.jpg", // 💡 Add your preferred background image path here
    accent: "#c084fc",
    href: "/gifts",
    volume: "VOLUME III",
  },
];

// ─── BACKGROUND AMBIENT ORBS ─────────────────────────────────
function AmbientBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <div className="absolute inset-0 bg-[#060606]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(251,113,133,0.08)_0%,transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_0%,rgba(6,6,6,0.98)_90%)]" />

      {/* Breathing Rose Orb */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          x: [0, 30, 0],
          y: [0, -20, 0],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-20 -left-20 w-[450px] h-[450px] rounded-full bg-rose-900/20 blur-[130px]"
      />

      {/* Breathing Gold Orb */}
      <motion.div
        animate={{
          scale: [1.1, 0.95, 1.1],
          x: [0, -40, 0],
          y: [0, 40, 0],
          opacity: [0.15, 0.22, 0.15],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 -right-20 w-[500px] h-[500px] rounded-full bg-amber-900/10 blur-[140px]"
      />
    </div>
  );
}

export default function HomePage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-[#060606] text-white flex flex-col font-sans selection:bg-rose-200 selection:text-black overflow-x-hidden relative">
      <AmbientBackground />

      {/* Top Luxury Navbar */}
      <nav className="w-full flex items-center justify-between px-6 md:px-16 py-8 bg-gradient-to-b from-black/60 to-transparent z-20 backdrop-blur-xs sticky top-0 border-b border-white/[0.03]">
        <motion.h1
          className="text-white text-2xl md:text-3xl font-light tracking-[0.25em] uppercase cursor-pointer select-none"
          style={{ fontFamily: "var(--font-playfair), serif" }}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          onClick={() => router.push("/")}
          whileHover={{ letterSpacing: "0.28em", color: "#fda4af" }}
        >
          Her.
        </motion.h1>

        <motion.div
          className="flex items-center gap-4"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-[10px] font-medium tracking-[0.4em] uppercase text-neutral-400 hidden sm:block">
            Bespoke Edition 2026
          </span>
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-neutral-900 to-neutral-800 border border-white/10 flex items-center justify-center shadow-2xl">
            <span className="text-sm filter drop-shadow-md text-rose-300">
              👑
            </span>
          </div>
        </motion.div>
      </nav>

      {/* Main Content Workspace */}
      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-7xl mx-auto px-6 z-20 py-12 md:py-16">
        {/* Editorial Heading Block */}
        <div className="text-center mb-16 space-y-4">
          <motion.span
            className="text-rose-300 text-[10px] md:text-xs font-semibold tracking-[0.4em] uppercase bg-rose-950/30 px-4 py-1.5 rounded-full border border-rose-900/30 shadow-inner inline-block"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            A Private Anniversary Release
          </motion.span>

          <motion.h2
            className="text-white text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.05]"
            style={{ fontFamily: "var(--font-playfair), serif" }}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            Happy Birthday, <br />
            <span className="bg-gradient-to-r from-rose-300 via-amber-200 to-purple-300 bg-clip-text text-transparent italic font-light font-serif">
              My Whole Heart.
            </span>
          </motion.h2>

          <motion.p
            className="text-neutral-400 text-xs md:text-sm font-light max-w-lg mx-auto mt-6 tracking-wide leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Welcome to your premium digital atelier. Select an experiencescape
            below to step through your special day.
          </motion.p>
        </div>

        {/* Premium Photographic Card Grid */}
        <div className="w-full flex justify-center py-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-8 justify-center items-center w-full max-w-5xl">
            {sections.map((section, i) => (
              <motion.div
                key={section.id}
                className="w-full h-[420px] flex flex-col justify-between relative rounded-3xl border border-white/[0.06] p-8 cursor-pointer overflow-hidden bg-neutral-950 shadow-2xl group"
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.2 + i * 0.15,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{
                  y: -12,
                  borderColor: "rgba(255,255,255,0.18)",
                  boxShadow: "0 35px 70px -15px rgba(0,0,0,0.95)",
                }}
                whileTap={{ scale: 0.99 }}
                onClick={() => router.push(section.href)}
              >
                {/* ─── NEW: Expensive Background Image Layer ─── */}
                <div className="absolute inset-0 z-0 overflow-hidden rounded-3xl pointer-events-none">
                  <img
                    src={section.bgImage}
                    alt={section.title}
                    className="w-full h-full object-cover opacity-20 grayscale-[50%] contrast-[1.1] scale-100 group-hover:scale-108 group-hover:opacity-40 group-hover:grayscale-0 transition-all duration-700 ease-out"
                  />
                  {/* Subtle luxurious color mask gradient blend */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-b ${section.bgGradient}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060606] via-transparent to-black/30" />
                </div>

                {/* Micro Ambient Radial Glow Overlay on Card Hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-10"
                  style={{
                    background: `radial-gradient(circle at 50% 20%, ${section.accent}15 0%, transparent 65%)`,
                  }}
                />

                {/* Top Label Row */}
                <div className="flex justify-between items-center relative z-20">
                  <div className="w-12 h-12 bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl flex items-center justify-center text-2xl shadow-xl group-hover:scale-110 group-hover:bg-white/[0.08] transition-all duration-500">
                    {section.emoji}
                  </div>
                  <span className="text-[9px] uppercase font-bold tracking-[0.25em] px-3 py-1 bg-black/40 backdrop-blur-md rounded-full border border-white/10 text-neutral-400">
                    {section.volume}
                  </span>
                </div>

                {/* Bottom Body Text Block Layer */}
                <div className="z-20 mt-auto space-y-3 relative">
                  <h3
                    className="text-white text-2xl font-medium tracking-wide transition-colors duration-500 group-hover:text-white drop-shadow-md"
                    style={{ fontFamily: "var(--font-playfair), serif" }}
                  >
                    {section.title}
                  </h3>

                  {/* Refined metadata ribbon banner */}
                  <p
                    className="text-[10px] font-semibold tracking-[0.18em] uppercase transition-all duration-500 drop-shadow-sm"
                    style={{ color: section.accent }}
                  >
                    {section.tagline}
                  </p>

                  {/* Delicate description copy block */}
                  <p className="text-neutral-400 text-xs font-light leading-relaxed group-hover:text-neutral-200 transition-colors duration-500">
                    {section.description}
                  </p>
                </div>

                {/* High-End Micro-Accent Bottom Line Border */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-[2.5px] opacity-10 group-hover:opacity-100 transition-all duration-700 transform scale-x-50 group-hover:scale-x-100 z-20"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${section.accent}, transparent)`,
                  }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Clean Premium Footer */}
      <footer className="w-full text-center py-8 text-[10px] text-neutral-600 tracking-[0.3em] uppercase z-20 mt-auto border-t border-t-white/[0.02]">
        Made with infinite love for you • © {new Date().getFullYear()}
      </footer>

      <style jsx global>{`
        body {
          background-color: #060606;
        }
      `}</style>
    </main>
  );
}
