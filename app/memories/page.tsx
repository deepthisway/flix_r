"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  places,
  Place,
  Memory,
  Photo,
  billboardSlideshow,
} from "@/data/memories";

// ─── Cozy Combined Media Popup ──────────────────────────────────
function MediaPopup({
  item,
  onClose,
}: {
  item: { src: string; story: string; isVideo?: boolean; title?: string };
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/95 backdrop-blur-xl z-50 flex items-center justify-center p-4 md:p-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-[#111111] rounded-3xl overflow-hidden max-w-5xl w-full flex flex-col md:flex-row border border-white/10 shadow-2xl relative"
          initial={{ scale: 0.93, y: 15, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.93, y: 15, opacity: 0 }}
          transition={{ type: "spring", duration: 0.55, bounce: 0.12 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 text-white/80 hover:text-white flex items-center justify-center backdrop-blur-md border border-white/20 transition-all hover:scale-105"
          >
            ✕
          </button>

          {/* Media Window Container */}
          <div className="md:w-3/5 bg-black flex items-center justify-center relative aspect-square md:aspect-auto md:min-h-[520px]">
            {item.isVideo ? (
              <video
                src={item.src}
                controls
                autoPlay
                className="w-full h-full object-contain max-h-[75vh]"
              />
            ) : (
              <img
                src={item.src}
                alt="Captured Moment"
                className="w-full h-full object-contain max-h-[75vh]"
              />
            )}
          </div>

          {/* Story Window Panel */}
          <div className="md:w-2/4 p-8 md:p-12 flex flex-col justify-between bg-gradient-to-b from-[#181818] to-[#0f0f0f] relative">
            <div className="absolute top-0 right-0 p-8 text-6xl text-white/5 font-serif select-none pointer-events-none">
              “
            </div>
            <div className="my-auto space-y-5">
              <span className="text-[#e50914] text-xs font-bold tracking-widest uppercase flex items-center gap-2 bg-[#e50914]/10 w-max px-3 py-1 rounded-full border border-[#e50914]/20">
                <span className="w-2 h-2 rounded-full bg-[#e50914] animate-pulse" />
                {item.isVideo ? "Unlocked Video Clip" : "Unlocked Snapshot"}
              </span>
              <h4 className="text-white font-bold text-xl font-serif tracking-wide">
                {item.title || "A Sweet Moment"}
              </h4>
              <p
                className="text-gray-200 text-lg leading-relaxed font-light tracking-wide"
                style={{
                  fontFamily: "var(--font-playfair), serif",
                  fontStyle: "italic",
                }}
              >
                "{item.story}"
              </p>
            </div>
            <div className="pt-6 border-t border-white/5 flex items-center justify-between text-xs text-gray-500 font-light">
              <span>Tap outside to re-lock the vault capsule</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Unifying Vault Grid View Screen ───────────────────
function PlaceCollectionScreen({
  place,
  onBack,
}: {
  place: Place;
  onBack: () => void;
}) {
  // Flatten everything into 15 easy media tokens (Photos + Videos)
  const vaultItems = [
    ...place.memories.flatMap((m) =>
      m.photos.map((p) => ({
        ...p,
        isVideo: false,
        title: m.title,
        id: `${m.id}-${p.src}`,
      })),
    ),
    ...place.memories
      .filter((m) => m.videoSrc)
      .map((m) => ({
        src: m.videoSrc!,
        story: `A snippet video clip from our time shared at ${place.label}: ${m.title}`,
        isVideo: true,
        title: m.title,
        id: `${m.id}-video`,
      })),
  ];

  const [unlockedIds, setUnlockedIds] = useState<string[]>([]);
  const [activePopupItem, setActivePopupItem] = useState<any | null>(null);
  const cardRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const handleOpenItem = (item: any) => {
    if (!unlockedIds.includes(item.id)) {
      setUnlockedIds((prev) => [...prev, item.id]);
    }
    setActivePopupItem(item);
  };

  const pickRandomMemory = () => {
    if (vaultItems.length === 0) return;
    const randomIndex = Math.floor(Math.random() * vaultItems.length);
    const chosenItem = vaultItems[randomIndex];

    // Add to unlocked list
    if (!unlockedIds.includes(chosenItem.id)) {
      setUnlockedIds((prev) => [...prev, chosenItem.id]);
    }

    // Smooth scroll down to the targeted capsule card item
    cardRefs.current[chosenItem.id]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });

    // Delay popup slightly to enjoy the scroll transition
    setTimeout(() => {
      setActivePopupItem(chosenItem);
    }, 600);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="min-h-screen bg-[#090909] text-white pt-24 pb-32 relative"
    >
      {/* Fixed Lucky Random Floating Action Button */}
      <div className="fixed bottom-8 right-8 z-40">
        <motion.button
          onClick={pickRandomMemory}
          className="bg-gradient-to-r from-rose-600 via-pink-600 to-amber-500 text-white font-bold text-xs md:text-sm tracking-widest uppercase px-6 py-4 rounded-full shadow-[0_10px_30px_rgba(229,9,20,0.4)] border border-white/20 flex items-center gap-2 group hover:scale-105 transition-all"
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="animate-spin duration-1000 inline-block group-hover:rotate-180 transition-transform">
            ✨
          </span>
          Pick Random Memory
        </motion.button>
      </div>

      {/* Top Section Header banner */}
      <div className="relative h-64 md:h-80 w-full flex flex-col justify-end overflow-hidden px-6 md:px-16 pb-8 border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <img
            src={place.heroPhoto}
            alt={place.label}
            className="w-full h-full object-cover opacity-20 scale-105 filter blur-[1px]"
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(180deg, transparent 0%, #090909 100%), linear-gradient(90deg, #090909 20%, transparent 100%)`,
            }}
          />
        </div>

        <button
          onClick={onBack}
          className="absolute top-8 left-6 md:left-16 text-white/50 hover:text-white text-xs tracking-widest uppercase transition-all flex items-center gap-2 group z-10"
        >
          <span className="transform group-hover:-translate-x-1 transition-transform inline-block">
            ←
          </span>{" "}
          Back to Hubs
        </button>

        <div className="flex items-center gap-5 relative z-10">
          <span className="text-5xl md:text-6xl filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
            {place.emoji}
          </span>
          <div>
            <h2
              className="text-white font-bold text-4xl md:text-5xl tracking-tight"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              {place.label} Vault
            </h2>
            <p className="text-xs md:text-sm text-gray-400 mt-2 font-light tracking-wide">
              🔒 {vaultItems.length} secret capsules waiting to be unlocked
              together.
            </p>
          </div>
        </div>
      </div>

      {/* Vault Unify Frame Matrix */}
      <div className="px-6 md:px-16 mt-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {vaultItems.map((item, idx) => {
            const isUnlocked = unlockedIds.includes(item.id);

            return (
              <motion.div
                key={item.id}
                ref={(el) => {
                  cardRefs.current[item.id] = el;
                }}
                onClick={() => handleOpenItem(item)}
                className="aspect-[3/4] bg-[#121212] rounded-2xl overflow-hidden border border-white/5 shadow-xl relative cursor-pointer group/vault transition-all duration-500 hover:border-white/20"
                whileHover={{ y: -6, scale: 1.02 }}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04 }}
              >
                {/* Background Media Representation */}
                <div className="absolute inset-0 w-full h-full transition-all duration-700">
                  {item.isVideo ? (
                    <video
                      src={item.src}
                      className={`w-full h-full object-cover pointer-events-none transition-all duration-700 ${isUnlocked ? "opacity-50 blur-0" : "opacity-20 blur-md grayscale"}`}
                    />
                  ) : (
                    <img
                      src={item.src}
                      alt=""
                      className={`w-full h-full object-cover pointer-events-none transition-all duration-700 ${isUnlocked ? "opacity-50 blur-0" : "opacity-20 blur-md grayscale"}`}
                    />
                  )}
                </div>

                {/* Dark Vignette Overlay block */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80" />

                {/* Blur Locked Cover Layer UI */}
                <AnimatePresence>
                  {!isUnlocked && (
                    <motion.div
                      className="absolute inset-0 bg-black/40 backdrop-blur-md flex flex-col items-center justify-center space-y-2 text-white/40 group-hover/vault:text-white/80 transition-colors"
                      exit={{ opacity: 0, scale: 0.9 }}
                    >
                      <span className="text-2xl transform group-hover/vault:scale-110 transition-transform">
                        🔒
                      </span>
                      <span className="text-[10px] tracking-widest font-bold uppercase">
                        Capsule {idx + 1}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Media Play Accent details */}
                <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
                  <div className="truncate">
                    <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">
                      {item.isVideo ? "📹 Video Clip" : "📷 Snapshot"}
                    </p>
                    <p className="text-white text-xs font-medium truncate font-serif italic mt-0.5">
                      {isUnlocked ? item.title : "???"}
                    </p>
                  </div>
                  {isUnlocked && (
                    <span className="text-rose-500 text-xs">♥</span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Floating Media Open Target */}
      {activePopupItem && (
        <MediaPopup
          item={activePopupItem}
          onClose={() => setActivePopupItem(null)}
        />
      )}
    </motion.div>
  );
}

// ─── Main Hub Controller ───────────────────────────────────────
export default function MemoriesPage() {
  const router = useRouter();
  const [activePlaceId, setActivePlaceId] = useState<string | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);

  // ─── AUDIO ENGINE ADAPTER ───
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const track = new Audio("/audio/sweet-memories.mp3");
    track.loop = true;
    track.volume = 0.4;

    track
      .play()
      .then(() => setIsPlaying(true))
      .catch((err) =>
        console.log("Autoplay waiting for click interaction:", err),
      );

    setAudio(track);

    return () => {
      track.pause();
      track.currentTime = 0;
    };
  }, []);

  const toggleMute = () => {
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play();
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndex((prevIndex) => (prevIndex + 1) % billboardSlideshow.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const selectedPlaceObj = places.find((p) => p.id === activePlaceId);

  return (
    <AnimatePresence mode="wait">
      {activePlaceId && selectedPlaceObj ? (
        <PlaceCollectionScreen
          key="collection-page"
          place={selectedPlaceObj}
          onBack={() => setActivePlaceId(null)}
        />
      ) : (
        <motion.div
          key="front-dashboard"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, x: -15 }}
          className="min-h-screen bg-[#060606] text-white selection:bg-rose-500 selection:text-white font-sans antialiased pb-28"
        >
          {/* Navbar */}
          <nav className="fixed top-0 left-0 right-0 z-30 bg-gradient-to-b from-black/90 to-transparent backdrop-blur-xs px-6 md:px-16 py-5 flex items-center justify-between border-b border-white/5">
            <button
              onClick={() => router.push("/home")}
              className="text-white/60 hover:text-white text-xs tracking-widest uppercase font-semibold transition-all flex items-center gap-2 group"
            >
              <span className="transform group-hover:-translate-x-1 transition-transform inline-block">
                ←
              </span>{" "}
              Home Hub
            </button>

            <button
              onClick={toggleMute}
              className="text-white/60 hover:text-white text-xs tracking-widest uppercase font-semibold transition-all flex items-center gap-2"
            >
              <span>{isPlaying ? "🎵 Music: ON" : "🔇 Music: OFF"}</span>
            </button>

            <h1
              className="text-rose-500 text-2xl md:text-3xl font-black tracking-widest cursor-default select-none transition-all hover:text-rose-400"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              HER.
            </h1>
          </nav>

          {/* Immersive Rotating Slideshow Banner Frame */}
          <div className="relative h-[60vh] md:h-[70vh] w-full flex flex-col justify-end overflow-hidden">
            <div className="absolute inset-0 bg-black">
              <AnimatePresence mode="popLayout">
                <motion.img
                  key={slideIndex}
                  src={billboardSlideshow[slideIndex]}
                  initial={{ opacity: 0, scale: 1.01 }}
                  animate={{ opacity: 0.38, scale: 1.02 }}
                  exit={{ opacity: 0, scale: 1.03 }}
                  transition={{ duration: 1.6, ease: "easeInOut" }}
                  alt="Scrapbook Slideshow Loop Frame"
                  className="w-full h-full object-cover filter blur-[2px]"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#060606] via-transparent to-black/40" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#060606] via-[#060606]/30 to-transparent" />
            </div>

            <div className="relative z-10 px-6 md:px-16 pb-16 max-w-4xl space-y-5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 text-rose-300 text-[11px] font-semibold tracking-widest uppercase backdrop-blur-lg border border-white/10 shadow-2xl">
                💝 Our Eternal Digital Scrapbook
              </span>
              <h2
                className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight text-white drop-shadow-xl"
                style={{ fontFamily: "var(--font-playfair), serif" }}
              >
                Pick a special place, <br />
                <span className="bg-gradient-to-r from-rose-500 via-pink-400 to-amber-300 bg-clip-text text-transparent drop-shadow-sm">
                  relive our dynamic moments.
                </span>
              </h2>
            </div>
          </div>

          {/* PHOTO-CARD DESTINATIONS REGION */}
          <div className="max-w-7xl mx-auto px-6 mt-8 space-y-8 flex flex-col items-center justify-center">
            <div className="text-center space-y-2">
              <h3 className="text-rose-400/80 font-bold text-xs tracking-widest uppercase">
                Browse By Destination Hubs
              </h3>
              <p className="text-xs md:text-sm text-gray-500 font-light max-w-md">
                Select any visual capsule below to transition into its dedicated
                memory vault
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full pt-4 px-2">
              {places.map((place) => (
                <motion.div
                  key={place.id}
                  className="h-64 md:h-72 rounded-3xl flex flex-col items-center justify-end cursor-pointer relative overflow-hidden group border border-white/10 shadow-2xl transition-all duration-500"
                  whileHover={{
                    y: -10,
                    borderColor: `${place.color}`,
                    shadow: "0 20px 40px rgba(0,0,0,0.7)",
                  }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActivePlaceId(place.id)}
                >
                  <div className="absolute inset-0 z-0 bg-neutral-900">
                    <img
                      src={place.heroPhoto}
                      alt={place.label}
                      className="w-full h-full object-cover opacity-40 grayscale-[25%] group-hover:opacity-65 group-hover:scale-110 group-hover:grayscale-0 transition-all duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 transition-opacity group-hover:opacity-85" />
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle, ${place.color} 0%, transparent 80%)`,
                      }}
                    />
                  </div>

                  <div className="relative z-10 w-full text-center pb-8 pt-4 px-4 flex flex-col items-center justify-center space-y-1">
                    <span className="text-4xl md:text-5xl mb-2 filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)] group-hover:scale-110 group-hover:rotate-6 transform transition-transform duration-500">
                      {place.emoji}
                    </span>
                    <span
                      className="text-white text-xl font-bold tracking-wide transition-colors group-hover:text-white"
                      style={{ fontFamily: "var(--font-playfair), serif" }}
                    >
                      {place.label}
                    </span>
                    <span className="text-gray-400 text-xs font-light tracking-wider bg-black/40 px-3 py-1 rounded-full backdrop-blur-md border border-white/5 group-hover:border-white/10 transition-colors">
                      {place.memories.length} memory chapters
                    </span>
                  </div>
                  <div
                    className="absolute bottom-0 left-0 right-0 h-1.5 transition-all duration-500 transform scale-x-70 group-hover:scale-x-100"
                    style={{ backgroundColor: `${place.color}` }}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
