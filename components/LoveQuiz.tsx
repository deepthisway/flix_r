"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { quizSections } from "@/data/questions";
import { useSound } from "@/hooks/useSound";

interface LoveQuizProps {
  onCompleteNextSection: () => void;
}

type GameStage = "intro" | "season_intro" | "playing" | "feedback" | "finished";

// --- RELAXED CINEMATIC ANIMATION TIMINGS ---
const relaxedFade = {
  duration: 0.8, // Increased from 0.5s for a smoother blend
  ease: [0.25, 1, 0.5, 1], // Custom cubic-bezier for a smooth deceleration decelerate
};

const relaxedSpring = {
  type: "spring",
  stiffness: 60, // Dropped from 120 -> makes movements much softer and slower
  damping: 14, // Controls the settling bounce smoothly
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18, // Lengthened delay between option reveals for an elegant waterfall effect
    },
  },
};

const optionVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: relaxedSpring,
  },
};

export default function LoveQuiz({ onCompleteNextSection }: LoveQuizProps) {
  const router = useRouter();
  const { playSound } = useSound();

  const [stage, setStage] = useState<GameStage>("intro");
  const [sectionIdx, setSectionIdx] = useState<number>(0);
  const [questionIdx, setQuestionIdx] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);

  const [points, setPoints] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [used5050, setUsed5050] = useState<boolean>(false);
  const [usedHint, setUsedHint] = useState<boolean>(false);
  const [showHintModal, setShowHintModal] = useState<boolean>(false);
  const [disabledOptions, setDisabledOptions] = useState<number[]>([]);

  const currentSection = quizSections[sectionIdx];
  const currentQuestion = currentSection.questions[questionIdx];
  const totalQuestions = quizSections.reduce(
    (acc, s) => acc + s.questions.length,
    0,
  );
  const globalQuestionNumber = sectionIdx * 4 + questionIdx + 1;

  const basePoints = 10;
  const currentMultiplier = streak >= 3 ? 1.5 : streak >= 2 ? 1.2 : 1.0;

  const handleAnswerSubmit = (optionIdx: number) => {
    setSelectedAnswer(optionIdx);
    const correct = optionIdx === currentQuestion.correctAnswer;
    setIsCorrect(correct);

    if (correct) {
      playSound("correct");
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      const calculatedMultiplier =
        nextStreak >= 3 ? 1.5 : nextStreak >= 2 ? 1.2 : 1.0;
      const pointsGained = Math.round(basePoints * calculatedMultiplier);
      setPoints((prev) => prev + pointsGained);
    } else {
      playSound("wrong");
      setStreak(0);
    }
    setStage("feedback");
  };

  const handleNext = () => {
    setDisabledOptions([]);
    if (questionIdx < 3) {
      setQuestionIdx((prev) => prev + 1);
      setSelectedAnswer(null);
      setStage("playing");
    } else {
      if (sectionIdx < quizSections.length - 1) {
        setSectionIdx((prev) => prev + 1);
        setQuestionIdx(0);
        setSelectedAnswer(null);
        setStage("season_intro");
      } else {
        playSound("success");
        localStorage.setItem("love_points", points.toString());
        setStage("finished");
      }
    }
  };

  const trigger5050 = () => {
    if (used5050 || stage !== "playing") return;
    setUsed5050(true);
    playSound("wrong");
    const correctIdx = currentQuestion.correctAnswer;
    const incorrectIndices = currentQuestion.options
      .map((_, idx) => idx)
      .filter((idx) => idx !== correctIdx);

    const toDisable = incorrectIndices
      .sort(() => 0.5 - Math.random())
      .slice(0, 2);
    setDisabledOptions(toDisable);
  };

  return (
    <div className="min-h-screen bg-[#0e0c0c] text-zinc-100 flex flex-col items-center justify-center px-4 relative overflow-hidden font-sans select-none">
      {/* AMBIENT GLOW NODES */}
      <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-rose-950/15 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-purple-950/15 blur-[140px] pointer-events-none" />

      {/* TOP LEFT: CINEMATIC GO HOME BUTTON */}
      <motion.button
        initial={{ opacity: 0, x: -15 }}
        animate={{ opacity: 1, x: 0 }}
        transition={relaxedFade}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => router.push("/home")}
        className="absolute top-6 left-6 z-50 flex items-center gap-2 bg-zinc-900/40 backdrop-blur-md border border-zinc-800/80 hover:border-rose-900/40 px-4 py-2 rounded-xl text-xs font-bold text-zinc-400 hover:text-rose-400 shadow-lg transition-colors cursor-pointer"
      >
        <span>←</span> Leave Show
      </motion.button>

      {/* FLOATING HUD GAME ZONE CORNER */}
      {stage === "playing" && (
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={relaxedFade}
          className="absolute top-6 right-6 flex items-center gap-4 bg-zinc-900/50 backdrop-blur-md border border-zinc-800/80 px-4 py-2 rounded-2xl shadow-xl z-50"
        >
          <div className="flex flex-col items-end">
            <span className="text-[9px] text-zinc-500 font-bold tracking-wider uppercase">
              Wallet Balance
            </span>
            <span className="text-xl font-black text-rose-500 font-mono">
              {points}{" "}
              <span className="text-xs font-normal text-zinc-400">PTS</span>
            </span>
          </div>
          {streak >= 2 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 80, damping: 12 }}
              className="flex items-center bg-rose-950/40 border border-rose-500/30 px-2.5 py-1 rounded-xl text-[10px] font-black text-rose-400 tracking-wide"
            >
              🔥 {streak} COMBO ({currentMultiplier}x)
            </motion.div>
          )}
        </motion.div>
      )}

      {/* LIFELINES HUD PANEL */}
      {stage === "playing" && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-50 w-full max-w-xs sm:max-w-none justify-center px-4">
          <motion.button
            whileHover={!used5050 ? { y: -2 } : {}}
            whileTap={!used5050 ? { scale: 0.97 } : {}}
            onClick={trigger5050}
            disabled={used5050}
            className={`px-5 py-2.5 text-xs font-bold rounded-xl border transition-all shadow-lg w-1/2 sm:w-auto cursor-pointer ${
              used5050
                ? "bg-zinc-950/40 border-zinc-900 text-zinc-600 cursor-not-allowed shadow-none"
                : "bg-zinc-900/60 backdrop-blur-md border-zinc-800 text-zinc-300 hover:border-rose-900/60 hover:text-rose-400"
            }`}
          >
            🎬 50 / 50 Split
          </motion.button>
          <motion.button
            whileHover={!usedHint ? { y: -2 } : {}}
            whileTap={!usedHint ? { scale: 0.97 } : {}}
            onClick={() => {
              if (!usedHint) {
                setUsedHint(true);
                setShowHintModal(true);
              }
            }}
            disabled={usedHint}
            className={`px-5 py-2.5 text-xs font-bold rounded-xl border transition-all shadow-lg w-1/2 sm:w-auto cursor-pointer ${
              usedHint
                ? "bg-zinc-950/40 border-zinc-900 text-zinc-600 cursor-not-allowed shadow-none"
                : "bg-zinc-900/60 backdrop-blur-md border-zinc-800 text-zinc-300 hover:border-purple-900/60 hover:text-purple-400"
            }`}
          >
            💡 Call Deepanshu
          </motion.button>
        </div>
      )}

      {/* MAIN GAME SLIDES TRANSITIONS */}
      <AnimatePresence mode="wait">
        {stage === "intro" && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={relaxedFade}
            className="text-center max-w-xl px-4 space-y-6"
          >
            <span className="text-rose-500 font-bold tracking-widest text-xs uppercase bg-rose-950/40 border border-rose-900/30 px-3 py-1 rounded-full shadow-inner">
              🌹 A Netflix Interactive Special
            </span>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-rose-300">
              The Ultimate <span className="text-rose-600">Love Quiz</span>
            </h1>
            <p className="text-zinc-400 text-sm md:text-base leading-relaxed font-light max-w-md mx-auto">
              Test your memory lane. Accumulate luxury score points to unlock
              real shopping rewards in the Bazaar.
            </p>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setStage("season_intro")}
              className="bg-gradient-to-r from-rose-600 to-red-600 text-white font-black py-3.5 px-10 rounded-xl text-base tracking-wide shadow-xl shadow-rose-950/30 cursor-pointer uppercase text-xs"
            >
              Start Special
            </motion.button>
          </motion.div>
        )}

        {stage === "season_intro" && (
          <motion.div
            key={`season-${sectionIdx}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={relaxedFade}
            className="text-center max-w-xl px-4 space-y-4"
          >
            <span className="text-rose-500 font-bold tracking-widest text-[10px] uppercase block">
              Up Next Segment
            </span>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white">
              {currentSection.title}
            </h2>
            <p className="text-zinc-400 text-sm font-light max-w-sm mx-auto leading-relaxed">
              {currentSection.subtitle}
            </p>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setStage("playing")}
              className="bg-white text-zinc-950 font-black py-3 px-8 rounded-xl text-sm uppercase tracking-wide shadow-lg cursor-pointer"
            >
              Begin Season
            </motion.button>
          </motion.div>
        )}

        {stage === "playing" && (
          <motion.div
            key={`q-${sectionIdx}-${questionIdx}`}
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -35 }}
            transition={relaxedSpring}
            className="w-full max-w-2xl bg-zinc-950/60 backdrop-blur-xl p-6 md:p-10 rounded-3xl border border-zinc-800/80 shadow-2xl space-y-8 relative"
          >
            <div className="flex justify-between items-center text-[10px] text-zinc-500 font-bold tracking-wider">
              <span className="text-rose-500 uppercase">
                {currentSection.title}
              </span>
              <span className="font-mono">
                PROGRESS: {globalQuestionNumber} / {totalQuestions}
              </span>
            </div>

            <h3 className="text-xl md:text-3xl font-extrabold tracking-tight text-zinc-100 leading-tight">
              {currentQuestion.question}
            </h3>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 gap-3"
            >
              {currentQuestion.options.map((option, idx) => {
                if (disabledOptions.includes(idx)) return null;
                return (
                  <motion.button
                    key={idx}
                    variants={optionVariants}
                    whileHover={{
                      x: 6,
                      borderColor: "rgba(225, 29, 72, 0.4)",
                      backgroundColor: "rgba(24, 24, 27, 0.6)",
                    }}
                    transition={{ duration: 0.3 }} // Smooth button hover reaction
                    onClick={() => handleAnswerSubmit(idx)}
                    className="w-full text-left bg-zinc-900/40 p-5 rounded-2xl border border-zinc-800/70 text-zinc-300 font-medium text-sm md:text-base transition-colors duration-300 cursor-pointer flex justify-between items-center group"
                  >
                    <span>{option}</span>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity text-rose-500 text-xs font-mono font-bold">
                      Select →
                    </span>
                  </motion.button>
                );
              })}
            </motion.div>
          </motion.div>
        )}

        {stage === "feedback" && (
          <motion.div
            key="feedback"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={relaxedFade}
            className="w-full max-w-xl text-center bg-zinc-950/60 backdrop-blur-xl p-8 rounded-3xl border border-zinc-800/80 shadow-2xl space-y-6"
          >
            <motion.div
              initial={{ scale: 0, rotate: -15 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 40, damping: 12 }} // Slower, softer heart entry
              className="text-6xl"
            >
              {isCorrect ? "💖" : "✨"}
            </motion.div>

            <h3
              className={`text-2xl md:text-3xl font-black tracking-tight ${isCorrect ? "text-emerald-400" : "text-rose-500"}`}
            >
              {isCorrect
                ? `Perfect Match! (+${Math.round(basePoints * currentMultiplier)} PTS)`
                : "Not Quite Perfect!"}
            </h3>

            <p className="text-zinc-300 text-sm md:text-base italic bg-zinc-900/40 p-5 rounded-2xl border border-zinc-900 leading-relaxed max-w-md mx-auto font-light">
              "{currentQuestion.rewardMessage}"
            </p>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleNext}
              className="bg-white text-zinc-950 font-black py-3.5 px-10 rounded-xl w-full sm:w-auto text-xs uppercase tracking-wider cursor-pointer shadow-md"
            >
              {globalQuestionNumber === totalQuestions
                ? "Finalize Special"
                : "Next Frame"}
            </motion.button>
          </motion.div>
        )}

        {stage === "finished" && (
          <motion.div
            key="finished"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={relaxedSpring}
            className="text-center max-w-2xl bg-gradient-to-b from-zinc-950 to-[#0e0c0c] p-8 md:p-14 rounded-3xl border border-rose-950/30 shadow-2xl space-y-6 relative overflow-hidden"
          >
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-40 h-40 bg-rose-500/10 rounded-full blur-2xl pointer-events-none" />

            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white">
              Show Completed! 🎬
            </h2>
            <p className="text-zinc-400 text-sm md:text-lg font-light max-w-md mx-auto leading-relaxed">
              You scored a beautiful final balance of{" "}
              <span className="text-rose-500 font-black font-mono text-xl md:text-2xl">
                {points} Love Pts
              </span>
              . Your wallet token is secured.
            </p>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={onCompleteNextSection}
              className="bg-gradient-to-r from-rose-600 to-red-600 text-white font-black py-4 px-10 rounded-xl text-sm tracking-widest uppercase shadow-xl shadow-rose-950/30 cursor-pointer"
            >
              Enter Love Bazaar 🎁
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PARCHMENT GLASS STYLE HINT MODAL */}
      <AnimatePresence>
        {showHintModal && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ scale: 0.93, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.93, opacity: 0, y: 15 }}
              transition={relaxedSpring}
              className="bg-zinc-950 border border-zinc-800 p-6 md:p-8 rounded-2xl max-w-sm w-full text-center space-y-4 shadow-2xl relative"
            >
              <span className="text-3xl block">💡</span>
              <h4 className="text-lg font-bold text-zinc-100 tracking-tight">
                Deepanshu's Secret Hint
              </h4>
              <p className="text-zinc-400 text-xs md:text-sm italic leading-relaxed font-light bg-zinc-900/40 p-4 rounded-xl border border-zinc-900">
                {currentQuestion.hint ||
                  "Think back to that exact moment. You were wearing my oversized black hoodie and smiling because you stole the last slice..."}
              </p>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setShowHintModal(false)}
                className="bg-rose-950/60 hover:bg-rose-900/60 border border-rose-800/40 text-rose-300 text-[10px] font-black uppercase tracking-wider py-2 px-6 rounded-xl cursor-pointer"
              >
                Got It
              </motion.button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
