"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { useSound } from "@/hooks/useSound";

interface GiftItem {
  id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  tag: string;
  color: string; // Tailored romantic accent glow
  isMysteryBox?: boolean;
}

const shopGifts: GiftItem[] = [
  {
    id: "hoodie",
    title: "Deepanshu's Comfy Hoodie",
    description:
      "Permanent rental right out of my closet. Infused with my favorite cologne. Wear it whenever you miss me.",
    price: 30,
    image: "🧥",
    tag: "⚠️ Only 1 left in stock",
    color: "from-amber-500/20 to-orange-600/10",
  },
  {
    id: "date-night",
    title: "Premium 3-Course Dinner Date",
    description:
      "You pick the spot, I dress sharp, pay the tab, and spend the entire evening treating you like the queen you are.",
    price: 50,
    image: "🕯️",
    tag: "✨ Best Seller",
    color: "from-rose-500/20 to-red-600/10",
  },
  {
    id: "mystery-box",
    title: "The Mystery Box",
    description:
      "Unlocks a direct digital view of my handwritten letter. Deeply personal and highly classified.",
    price: 40,
    image: "🎁",
    tag: "🔒 Locked by Kiss & Hug Protocol",
    isMysteryBox: true,
    color: "from-purple-500/20 to-pink-600/10",
  },
  {
    id: "massage",
    title: "30-Min Back Massage Vouchers",
    description:
      "A professional-grade, no-time-limit massage whenever you are tired from a long, exhausting day.",
    price: 25,
    image: "💆‍♀️",
    tag: "⚡ 99% Off Deal of the Day",
    color: "from-emerald-500/20 to-teal-600/10",
  },
];

// Framer Motion layout orchestration variants
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 15 },
  },
};

export default function GiftPickerPage() {
  const { playSound } = useSound();
  const [wallet, setWallet] = useState<number>(100);
  const [cart, setCart] = useState<GiftItem[]>([]);
  const [promoCode, setPromoCode] = useState<string>("");
  const [usedPromo, setUsedPromo] = useState<boolean>(false);
  const [mysteryUnlocked, setMysteryUnlocked] = useState<boolean>(false);
  const [showLetter, setShowLetter] = useState<boolean>(false);
  const [orderPlaced, setOrderPlaced] = useState<boolean>(false);
  const [orderId, setOrderId] = useState<string>("");

  useEffect(() => {
    const savedPoints = localStorage.getItem("love_points");
    if (savedPoints) setWallet(parseInt(savedPoints));
  }, []);

  const addToCart = (item: GiftItem) => {
    if (wallet >= item.price) {
      playSound("correct");
      setCart([...cart, item]);
      setWallet(wallet - item.price);
    } else {
      playSound("wrong");
    }
  };

  const removeFromCart = (index: number) => {
    playSound("wrong");
    const itemToRemove = cart[index];
    setCart(cart.filter((_, i) => i !== index));
    setWallet(wallet + itemToRemove.price);
  };

  const applyPromo = () => {
    if (promoCode.trim().toUpperCase() === "LOVEYOU3000" && !usedPromo) {
      playSound("success");
      setWallet((prev) => prev + 20);
      setUsedPromo(true);
    } else {
      playSound("wrong");
    }
  };

  const handleCheckout = () => {
    const randomId = "BDAY-" + Math.floor(100000 + Math.random() * 900000);
    setOrderId(randomId);
    setOrderPlaced(true);
    playSound("success");
    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.55 },
      colors: ["#be123c", "#fda4af", "#ffffff"],
    });
  };

  const getCartCommentary = () => {
    if (cart.length === 0)
      return "Fill this bag with promises of our next memories together...";
    if (cart.some((c) => c.id === "hoodie") && cart.length === 1)
      return "Stealing my hoodie already? Classic. I hope it keeps you warm. ❤️";
    if (cart.some((c) => c.id === "mystery-box"))
      return "Ouuu, opening my heart file? Get ready to blush. 👀";
    return "You have immaculate taste. I can't wait to fulfill these for you.";
  };

  return (
    <div className="min-h-screen bg-[#0e0c0c] text-zinc-100 py-12 px-4 md:px-8 font-sans relative overflow-hidden">
      {/* AMBIENT ROMANTIC BACKGROUND BLURS */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-rose-900/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-900/10 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {!orderPlaced ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* LEFT AREA: TITLE & ITEMS */}
            <div className="lg:col-span-2 space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-1"
              >
                <span className="text-rose-500 font-semibold tracking-widest text-xs uppercase flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />{" "}
                  Custom Birthday Experience
                </span>
                <h1 className="text-3xl md:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-rose-300">
                  The Love <span className="text-rose-600">Bazaar</span>
                </h1>
                <p className="text-zinc-400 text-xs md:text-sm">
                  Spend your hard-earned love points on custom dates, cozy
                  favors, and secrets.
                </p>
              </motion.div>

              {/* WALLET BAR */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-zinc-900/60 backdrop-blur-md border border-zinc-800/80 p-5 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-4 shadow-xl"
              >
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <div className="p-3 bg-rose-950/40 border border-rose-800/30 rounded-xl text-2xl text-rose-500">
                    💰
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
                      Your Redeemable Balance
                    </p>
                    <p className="text-3xl font-black text-rose-500 tracking-tight">
                      {wallet}{" "}
                      <span className="text-xs font-normal text-zinc-400 font-mono tracking-normal">
                        LOVE PTS
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex gap-2 w-full sm:w-auto relative">
                  <input
                    type="text"
                    placeholder="Enter Secret Code..."
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    disabled={usedPromo}
                    className="bg-black/40 border border-zinc-800 px-4 py-2 rounded-xl text-xs text-white focus:outline-none focus:border-rose-600 disabled:opacity-40 w-full sm:w-44 tracking-wide font-mono transition-colors"
                  />
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={applyPromo}
                    disabled={usedPromo}
                    className="bg-rose-950/60 hover:bg-rose-900/80 border border-rose-800/40 px-4 py-2 rounded-xl text-[10px] font-black uppercase text-rose-300 transition-all disabled:opacity-30 whitespace-nowrap"
                  >
                    {usedPromo ? "Unlocked ✓" : "Unlock"}
                  </motion.button>
                </div>
              </motion.div>

              {/* CARD GENERATOR */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 md:grid-cols-2 gap-5"
              >
                {shopGifts.map((gift) => {
                  const inCartCount = cart.filter(
                    (c) => c.id === gift.id,
                  ).length;
                  const canAfford = wallet >= gift.price;
                  const isMysteryLocked = gift.isMysteryBox && !mysteryUnlocked;

                  return (
                    <motion.div
                      key={gift.id}
                      variants={cardVariants}
                      whileHover={{ y: -5, transition: { duration: 0.2 } }}
                      className={`bg-gradient-to-b ${gift.color} to-zinc-950 border border-zinc-800/70 hover:border-rose-900/50 p-6 rounded-2xl flex flex-col justify-between shadow-xl relative overflow-hidden transition-colors duration-300`}
                    >
                      {/* Decorative inner background aura glow */}
                      <div className="absolute -top-10 -right-10 w-24 h-24 bg-white/5 rounded-full blur-xl pointer-events-none" />

                      <div>
                        <div className="flex justify-between items-start gap-2 mb-4">
                          <motion.div
                            animate={
                              gift.isMysteryBox && !mysteryUnlocked
                                ? { scale: [1, 1.1, 1] }
                                : {}
                            }
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="text-4xl bg-zinc-900/60 p-2.5 rounded-xl border border-zinc-800/60 w-fit"
                          >
                            {gift.image}
                          </motion.div>
                          <span className="bg-zinc-900/90 border border-zinc-800 text-zinc-400 font-medium px-2.5 py-0.5 rounded-full text-[9px] tracking-wide uppercase shadow-inner">
                            {gift.tag}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-zinc-100 tracking-tight">
                          {gift.title}
                        </h3>
                        <p className="text-zinc-400 text-xs mt-1.5 leading-relaxed font-light">
                          {gift.description}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-zinc-900 flex justify-between items-center">
                        <div>
                          <p className="text-[9px] text-zinc-500 uppercase font-bold tracking-wider">
                            Cost
                          </p>
                          <span className="font-black font-mono text-zinc-100 text-lg">
                            {gift.price}
                            <span className="text-[10px] font-bold text-rose-500 ml-0.5">
                              PTS
                            </span>
                          </span>
                        </div>

                        {isMysteryLocked ? (
                          <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => {
                              setMysteryUnlocked(true);
                              setShowLetter(true);
                            }}
                            className="bg-gradient-to-r from-purple-900/40 to-pink-900/40 border border-purple-500/40 text-purple-200 font-bold py-2 px-4 rounded-xl text-xs hover:from-purple-800/60 hover:to-pink-800/60 transition-all shadow-md shadow-purple-950/50"
                          >
                            🔓 Unlock Secret Letter
                          </motion.button>
                        ) : (
                          <motion.button
                            whileHover={canAfford ? { scale: 1.05 } : {}}
                            whileTap={canAfford ? { scale: 0.95 } : {}}
                            onClick={() => addToCart(gift)}
                            disabled={!canAfford}
                            className={`py-2 px-4 rounded-xl text-xs font-black tracking-wide uppercase transition-all ${
                              canAfford
                                ? "bg-white text-zinc-950 hover:bg-rose-100 shadow-lg shadow-white/5 cursor-pointer"
                                : "bg-zinc-900 text-zinc-600 cursor-not-allowed border border-zinc-800/60"
                            }`}
                          >
                            {inCartCount > 0
                              ? `Add Another (${inCartCount})`
                              : "Claim Reward"}
                          </motion.button>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>

            {/* RIGHT COLUMN: THE COZY CART */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-zinc-950/80 backdrop-blur-xl border border-zinc-800 p-6 rounded-2xl flex flex-col justify-between h-fit lg:sticky lg:top-8 shadow-2xl w-full"
            >
              <div>
                <div className="flex justify-between items-center border-b border-zinc-900 pb-4 mb-4">
                  <h2 className="text-xl font-extrabold tracking-tight flex items-center gap-2">
                    <span>🛍️</span> Your Selection
                  </h2>
                  <span className="bg-rose-950/50 text-rose-400 font-mono text-xs px-2.5 py-0.5 rounded-full border border-rose-900/30 font-bold">
                    {cart.length} Items
                  </span>
                </div>

                <p className="text-xs text-zinc-400 bg-zinc-900/40 border border-zinc-900 p-3 rounded-xl mb-4 leading-relaxed italic">
                  "{getCartCommentary()}"
                </p>

                <div className="space-y-2 max-h-64 overflow-y-auto pr-1 scrollbar-thin">
                  <AnimatePresence initial={false}>
                    {cart.map((cartItem, index) => (
                      <motion.div
                        key={`${cartItem.id}-${index}`}
                        initial={{ opacity: 0, height: 0, y: -10 }}
                        animate={{ opacity: 1, height: "auto", y: 0 }}
                        exit={{ opacity: 0, height: 0, y: 10 }}
                        className="flex justify-between items-center bg-zinc-900/30 border border-zinc-900 p-3 rounded-xl group hover:border-zinc-800/80 transition-colors"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="text-xl">{cartItem.image}</span>
                          <div>
                            <p className="text-xs font-bold text-zinc-200 line-clamp-1">
                              {cartItem.title}
                            </p>
                            <p className="text-[10px] text-rose-400 font-mono font-medium">
                              {cartItem.price} Pts
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => removeFromCart(index)}
                          className="text-zinc-600 hover:text-rose-500 text-xs font-bold p-1 transition-colors"
                        >
                          ✕
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              <div className="mt-8 border-t border-zinc-900 pt-4 space-y-4">
                <button
                  onClick={handleCheckout}
                  disabled={cart.length === 0}
                  className="w-full bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-black py-3.5 rounded-xl text-center tracking-wider transition-all shadow-lg shadow-rose-950/20 disabled:opacity-20 disabled:cursor-not-allowed text-xs uppercase cursor-pointer"
                >
                  Lock In My Rewards 🌹
                </button>
              </div>
            </motion.div>
          </div>
        ) : (
          /* THE MEMORY RECEIPT COMPONENT */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-6"
          >
            <div className="w-full max-w-md bg-zinc-950/90 backdrop-blur-md border border-zinc-800 p-8 rounded-3xl text-center shadow-2xl relative overflow-hidden">
              <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-48 h-48 bg-rose-500/10 rounded-full blur-2xl pointer-events-none" />

              <div className="bg-rose-950/60 border border-rose-800/40 text-rose-300 font-black px-4 py-1 rounded-full text-[9px] tracking-widest uppercase w-fit mx-auto shadow-md">
                ✨ SYSTEM LOCKED & SECURED
              </div>

              <span className="text-5xl mt-6 block animate-bounce">🎫</span>
              <h2 className="text-2xl font-black mt-3 tracking-tight text-white">
                Your Fulfillment Voucher
              </h2>
              <p className="text-zinc-500 text-[10px] font-mono mt-1 uppercase tracking-wider">
                Receipt ID: {orderId}
              </p>

              <div className="my-6 border-y border-dashed border-zinc-800 py-4 text-left space-y-3">
                <span className="text-[9px] uppercase font-black text-zinc-500 tracking-widest block">
                  Prizes to Redeem:
                </span>
                <ul className="space-y-2.5">
                  {cart.map((item, index) => (
                    <motion.li
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      key={index}
                      className="flex justify-between items-center text-xs bg-zinc-900/30 px-3 py-2 rounded-xl border border-zinc-900"
                    >
                      <span className="text-zinc-200 font-medium flex items-center gap-2">
                        <span>{item.image}</span> {item.title}
                      </span>
                      <span className="text-zinc-500 font-mono text-[10px] bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
                        x1
                      </span>
                    </motion.li>
                  ))}
                  {mysteryUnlocked && (
                    <motion.li
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex justify-between items-center text-[11px] bg-purple-950/20 px-3 py-2 rounded-xl border border-purple-900/30 text-purple-300 font-semibold"
                    >
                      <span>💋 Kiss & Hug Protocol Debt</span>
                      <span className="animate-pulse text-[10px] font-mono">
                        PENDING REDEMPTION
                      </span>
                    </motion.li>
                  )}
                </ul>
              </div>

              <p className="text-zinc-400 text-xs italic leading-relaxed px-1 font-light">
                "These promises are permanently saved to my database. Take a
                screenshot of this receipt card and text it to me right now to
                claim your gifts. Happy Birthday, my love! ❤️"
              </p>
            </div>
          </motion.div>
        )}

        {/* PARCHMENT STYLE HANDWRITTEN LETTER POPUP MODAL */}
        <AnimatePresence>
          {showLetter && (
            <div className="fixed inset-0 bg-black/85 backdrop-blur-lg flex items-center justify-center z-50 p-4">
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 30 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 30 }}
                transition={{ type: "spring", duration: 0.5 }}
                className="bg-[#fdfbf7] text-zinc-900 p-6 md:p-10 rounded-3xl max-w-lg w-full max-h-[80vh] overflow-y-auto shadow-2xl border border-amber-200/60 font-serif relative"
              >
                {/* Vintage decorative elements */}
                <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 rounded-t-3xl" />

                <div className="flex justify-between items-center border-b border-amber-200/80 pb-4 mb-6 font-sans">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-amber-800 flex items-center gap-1.5">
                    📜 Sealed Confession File
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowLetter(false)}
                    className="text-zinc-400 hover:text-zinc-950 text-xs font-bold bg-zinc-100 hover:bg-zinc-200/80 px-2.5 py-1 rounded-full transition-all"
                  >
                    Close Preview
                  </motion.button>
                </div>

                <div className="space-y-4 text-base md:text-lg leading-relaxed text-zinc-800 tracking-wide select-none">
                  <p className="italic font-medium text-amber-900">
                    My Dearest,
                  </p>
                  <p>
                    If you are reading this, it means you successfully agreed to
                    pay the hug and kiss tax. Best trade deal in history if you
                    ask me.
                  </p>
                  <p>
                    I wanted to write this because sometimes raw screen code
                    can't fully capture or express how much you truly mean to
                    me. Over the past months and years, you have become my
                    absolute safe haven.
                  </p>
                  <p>
                    Seeing your smile, hearing your laugh, and navigating this
                    completely crazy world together has been the single best
                    adventure of my life. You make everything brighter.
                  </p>
                  <div className="text-right font-bold mt-10 font-sans text-xs uppercase tracking-wider text-rose-700">
                    Forever Yours,
                    <p className="font-serif text-xl tracking-normal text-zinc-900 normal-case mt-1">
                      Deepanshu ❤️
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
