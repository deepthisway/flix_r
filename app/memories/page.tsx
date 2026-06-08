"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  places,
  Place,
  Memory,
  Photo,
  billboardSlideshow,
} from "@/data/memories";

// ─── Cozy Photo Modal ──────────────────────────────────────────
function PhotoPopup({ photo, onClose }: { photo: Photo; onClose: () => void }) {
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

          <div className="md:w-3/5 bg-black flex items-center justify-center relative aspect-square md:aspect-auto md:min-h-[520px]">
            <img
              src={photo.src}
              alt="Captured Moment"
              className="w-full h-full object-contain max-h-[75vh]"
            />
          </div>

          <div className="md:w-2/4 p-8 md:p-12 flex flex-col justify-between bg-gradient-to-b from-[#181818] to-[#0f0f0f] relative">
            <div className="absolute top-0 right-0 p-8 text-6xl text-white/5 font-serif select-none pointer-events-none">
              “
            </div>
            <div className="my-auto space-y-5">
              <span className="text-[#e50914] text-xs font-bold tracking-widest uppercase flex items-center gap-2 bg-[#e50914]/10 w-max px-3 py-1 rounded-full border border-[#e50914]/20">
                <span className="w-2 h-2 rounded-full bg-[#e50914] animate-pulse" />
                Locked Memory
              </span>
              <p
                className="text-gray-200 text-xl md:text-2xl leading-relaxed font-light tracking-wide"
                style={{
                  fontFamily: "var(--font-playfair), serif",
                  fontStyle: "italic",
                }}
              >
                "{photo.story}"
              </p>
            </div>
            <div className="pt-6 border-t border-white/5 flex items-center justify-between text-xs text-gray-500 font-light">
              <span>Tap outside to return to the scrapbook</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Dedicated Place Collection Screen ────────────────
function PlaceCollectionScreen({
  place,
  onBack,
}: {
  place: Place;
  onBack: () => void;
}) {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="min-h-screen bg-[#090909] text-white pt-24 pb-24"
    >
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
              {place.label}
            </h2>
            <p className="text-xs md:text-sm text-gray-400 mt-2 font-light tracking-wide">
              ✨ {place.memories.length} sweet chapters written together
            </p>
          </div>
        </div>
      </div>

      <div className="px-6 md:px-16 mt-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {place.memories.map((memory) => (
            <motion.div
              key={memory.id}
              className="bg-[#121212] rounded-3xl overflow-hidden border border-white/5 shadow-2xl flex flex-col transition-all duration-500 hover:border-white/20 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] group/card"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Card Main Block Banner */}
              <div className="aspect-video bg-black overflow-hidden relative">
                {memory.photos[0] && (
                  <img
                    src={memory.photos[0].src}
                    alt={memory.title}
                    className="w-full h-full object-cover opacity-60 group-hover/card:opacity-80 transition-all duration-700 group-hover/card:scale-105 transform"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent opacity-90" />

                {memory.videoSrc && (
                  <span className="absolute top-4 right-4 bg-rose-600/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] text-white font-bold tracking-wider uppercase shadow-md border border-white/10">
                    ▶ Play Video
                  </span>
                )}

                <div className="absolute bottom-4 left-6 right-6">
                  <h3
                    className="text-white font-bold text-xl md:text-2xl tracking-wide drop-shadow-md"
                    style={{ fontFamily: "var(--font-playfair), serif" }}
                  >
                    {memory.title}
                  </h3>
                </div>
              </div>

              {/* Descriptions & inline Gallery segment */}
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between space-y-6">
                <p className="text-gray-400 text-sm md:text-base font-light leading-relaxed tracking-wide">
                  {memory.description}
                </p>

                {/* Video Block container */}
                {memory.videoSrc && (
                  <div className="rounded-2xl overflow-hidden bg-black border border-white/5 relative shadow-inner">
                    <video
                      src={memory.videoSrc}
                      controls
                      className="w-full max-h-[250px] object-cover"
                      poster={memory.photos[0]?.src}
                    />
                  </div>
                )}

                {/* Polaroid Frame Albums */}
                <div className="space-y-4 pt-2">
                  <span className="text-[10px] uppercase tracking-widest text-rose-400/80 font-bold block">
                    Polaroid Album — Tap to open story
                  </span>
                  <div className="flex gap-4 overflow-x-auto pb-3 pt-1 scrollbar-hide snap-x">
                    {memory.photos.map((photo, pIdx) => (
                      <motion.div
                        key={pIdx}
                        className="w-24 h-28 flex-shrink-0 bg-white p-1.5 pb-5 rounded shadow-xl cursor-pointer snap-center relative border border-gray-200"
                        whileHover={{
                          scale: 1.08,
                          y: -4,
                          rotate: pIdx % 2 === 0 ? 3 : -3,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 15,
                        }}
                        onClick={() => setSelectedPhoto(photo)}
                      >
                        <div className="w-full h-20 bg-[#222] overflow-hidden rounded-sm">
                          <img
                            src={photo.src}
                            alt="Polaroid slice"
                            className="w-full h-full object-cover filter contrast-[1.05]"
                          />
                        </div>
                        <div className="absolute bottom-1.5 left-0 right-0 text-[7px] text-center text-gray-500 font-serif italic tracking-tighter px-1 truncate">
                          ♥ {photo.story}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {selectedPhoto && (
        <PhotoPopup
          photo={selectedPhoto}
          onClose={() => setSelectedPhoto(null)}
        />
      )}
    </motion.div>
  );
}

// ─── Main Hub Controller ───────────────────────────────────────
export default function MemoriesPage() {
  const router = useRouter();
  const [activePlaceId, setActivePlaceId] = useState<string | null>(null);

  // Dynamic Transition State Controls for Background Slideshow
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    // Gracefully cycle images every 4.5 seconds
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
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 0.38, scale: 1.05 }}
                  exit={{ opacity: 0, scale: 1.08 }}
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

          {/* UPGRADED PHOTO-CARD DESTINATIONS REGION */}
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

            {/* Premium Immersive Photographic Destination Grid Grid */}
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
                  {/* Photo Placed Behind Card Component */}
                  <div className="absolute inset-0 z-0 bg-neutral-900">
                    <img
                      src={place.heroPhoto}
                      alt={place.label}
                      className="w-full h-full object-cover opacity-40 grayscale-[25%] group-hover:opacity-65 group-hover:scale-110 group-hover:grayscale-0 transition-all duration-700 ease-out"
                    />
                    {/* Multi-tier atmospheric gradient map overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 transition-opacity group-hover:opacity-85" />
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle, ${place.color} 0%, transparent 80%)`,
                      }}
                    />
                  </div>

                  {/* Card Content Layer */}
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

                  {/* Netflix-style custom accent bar line glow */}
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
