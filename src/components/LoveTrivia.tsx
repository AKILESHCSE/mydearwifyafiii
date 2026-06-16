/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HelpCircle, Award, CheckCircle2, XCircle, ChevronRight, RotateCcw, Heart, Star } from "lucide-react";

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

const triviaQuestions: Question[] = [
  {
    id: 1,
    question: "When was the gorgeous Queen of My Heart, Afiii, born? 🎂",
    options: ["04 August 2000", "12 September 1999", "04 August 2001", "25 October 2000"],
    correct: 0,
    explanation: "Correct! Afiii was born on the beautiful day of August 4th, 2000, bringing stardust into our lives. ❤️",
  },
  {
    id: 2,
    question: "What year did Habib first fall deeply and eternally in love with Afiii? 👀",
    options: ["2021", "2022", "2023", "2024"],
    correct: 2,
    explanation: "Correct! In 2023, Habib found his ultimate answer under Allah's warm guidance. 💕",
  },
  {
    id: 3,
    question: "Who uses the terms of affection 'da' and 'di' correctly? 🥰",
    options: [
      "Habib calls Afiii 'da', Afiii calls Habib 'di'",
      "Afiii calls Habib 'da', Habib calls Afiii 'di'",
      "We always call each other 'habibi' exclusively",
      "We do not use affection terms"
    ],
    correct: 1,
    explanation: "Correct! As captured in our beautiful daily chats, Afiii affectionately says 'da' and Habib replies with 'di'!  🌸",
  },
  {
    id: 4,
    question: "What is our absolute promise regarding conflicts or small down moments? 💍",
    options: [
      "Wait 2 days to reconcile",
      "Forgive instantly, hug it out, and hold silver-haired hands till Jannah",
      "Argue about who did it first",
      "Avoid talking about it"
    ],
    correct: 1,
    explanation: "Correct! Our sacred bond means instant forgiveness, holding silver-haired hands closely, and targeting Jannah together. 🤝",
  },
];

export default function LoveTrivia() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const activeQuestion = triviaQuestions[currentIdx];

  const handleSelect = (idx: number) => {
    if (isSubmitted) return;
    setSelectedIdx(idx);
  };

  const handleSubmit = () => {
    if (selectedIdx === null || isSubmitted) return;
    
    const isCorrect = selectedIdx === activeQuestion.correct;
    if (isCorrect) {
      setScore((prev) => prev + 1);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);
    }
    setIsSubmitted(true);
  };

  const handleNext = () => {
    setSelectedIdx(null);
    setIsSubmitted(false);

    if (currentIdx < triviaQuestions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedIdx(null);
    setIsSubmitted(false);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <section id="trivia-section" className="relative py-20 px-4 md:px-8 z-20 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-pink-500/5 dark:bg-pink-600/10 blur-3xl pointer-events-none" />

      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-pink-500 bg-pink-500/10 dark:bg-pink-500/20 px-4.5 py-1.5 rounded-full border border-pink-400/20">
            Play Game
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white mt-4 tracking-tight">
            Our Love Story Trivia
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 dark:text-gray-400 mt-2">
            A playful, romantic game! Let's see how closely we cherish our beautiful milestones
          </p>
        </div>

        <div className="max-w-xl mx-auto bg-white/40 dark:bg-neutral-900/60 backdrop-blur-xl border border-rose-100 dark:border-purple-950/40 p-6 sm:p-8 rounded-[36px] shadow-2xl relative overflow-hidden flex flex-col min-h-[380px] justify-between">
          
          {/* Header Progress indicator */}
          <div className="flex items-center justify-between mb-6 select-none">
            <span className="text-xs font-mono font-bold text-neutral-400 dark:text-gray-500 uppercase tracking-widest">
              {!quizFinished ? `Question ${currentIdx + 1} of ${triviaQuestions.length}` : "Finished!"}
            </span>
            <div className="flex items-center gap-1.5 text-rose-500">
              <Heart className="w-4 h-4 fill-current animate-pulse" />
              <span className="text-xs font-bold font-mono tracking-wider">Score: {score}</span>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {!quizFinished ? (
              <motion.div
                key={activeQuestion.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 flex-1 flex flex-col justify-between"
              >
                {/* Question */}
                <h3 className="text-base sm:text-lg font-extrabold text-neutral-800 dark:text-white leading-snug tracking-tight">
                  {activeQuestion.question}
                </h3>

                {/* Options List */}
                <div className="space-y-3 my-4">
                  {activeQuestion.options.map((option, idx) => {
                    const isSelected = selectedIdx === idx;
                    const isCorrectOption = idx === activeQuestion.correct;
                    
                    let optionBgCurrent = "bg-white/50 dark:bg-neutral-950/40 hover:bg-white dark:hover:bg-neutral-900 border-neutral-300 dark:border-neutral-850 hover:border-pink-500/40";
                    if (isSelected) {
                      optionBgCurrent = "bg-pink-100/40 dark:bg-pink-950/30 border-pink-500 text-pink-600 dark:text-pink-300 ring-1 ring-pink-500";
                    }
                    if (isSubmitted) {
                      if (isCorrectOption) {
                        optionBgCurrent = "bg-emerald-500/15 border-emerald-500 text-emerald-600 dark:text-emerald-300 font-bold ring-1 ring-emerald-500";
                      } else if (isSelected) {
                        optionBgCurrent = "bg-rose-500/15 border-rose-500 text-rose-600 dark:text-rose-300 ring-1 ring-rose-500";
                      } else {
                        optionBgCurrent = "opacity-40 bg-neutral-100 dark:bg-neutral-900 border-transparent text-neutral-400";
                      }
                    }

                    return (
                      <button
                        key={idx}
                        disabled={isSubmitted}
                        onClick={() => handleSelect(idx)}
                        className={`w-full text-left p-4.5 rounded-2xl border text-xs sm:text-sm font-semibold tracking-wide transition-all flex items-center justify-between cursor-pointer ${optionBgCurrent}`}
                      >
                        <span>{option}</span>
                        {isSubmitted && isCorrectOption && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                        {isSubmitted && isSelected && !isCorrectOption && <XCircle className="w-4 h-4 text-rose-500 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation text */}
                {isSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-2xl bg-neutral-100/60 dark:bg-neutral-950/40 border border-neutral-200 dark:border-neutral-900 text-xs sm:text-sm text-neutral-600 dark:text-gray-300 italic font-medium leading-relaxed"
                  >
                    {activeQuestion.explanation}
                  </motion.div>
                )}

                {/* Control Action Buttons */}
                <div className="flex items-center justify-end pt-4">
                  {!isSubmitted ? (
                    <button
                      onClick={handleSubmit}
                      disabled={selectedIdx === null}
                      className="px-5 py-2.5 rounded-full text-xs font-bold bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-900 transition-all cursor-pointer active:scale-95 disabled:opacity-40 disabled:pointer-events-none"
                    >
                      Check Answer
                    </button>
                  ) : (
                    <button
                      onClick={handleNext}
                      className="px-5 py-2.5 rounded-full text-xs font-bold bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 text-white transition-all cursor-pointer flex items-center gap-1 hover:gap-2 active:scale-95"
                    >
                      <span>{currentIdx < triviaQuestions.length - 1 ? "Next Question" : "View Results"}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6 flex-1 flex flex-col justify-center items-center text-center p-4 sm:p-6"
              >
                <div className="w-16 h-16 rounded-full bg-pink-500/10 border border-pink-400/20 flex items-center justify-center mb-2">
                  <Award className="w-9 h-9 text-pink-500 animate-[bounce_1.5s_infinite]" />
                </div>

                <div className="space-y-2 select-none">
                  <h3 className="text-xl sm:text-2xl font-black text-neutral-800 dark:text-white tracking-tight">
                    Trivia Complete! 🎉
                  </h3>
                  <p className="text-sm text-neutral-500 dark:text-gray-300 font-medium px-4">
                    Deeply cherished! You scored <strong className="text-pink-500 font-black">{score} / {triviaQuestions.length}</strong>! Every memory represents our eternal path together.
                  </p>
                </div>

                <button
                  onClick={handleRestart}
                  className="px-5 py-3 rounded-full text-xs font-extrabold bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600 text-white shadow-xl hover:scale-102 active:scale-95 transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Play Again</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Correct choice absolute confetti layer */}
          <AnimatePresence>
            {showConfetti && (
              <div className="absolute inset-0 pointer-events-none overflow-hidden z-35 flex items-center justify-center">
                {[...Array(16)].map((_, i) => {
                  const left = Math.random() * 100;
                  const delay = Math.random() * 0.4;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 1, scale: 0.6, y: 150, x: 0 }}
                      animate={{
                        opacity: [1, 1, 0],
                        y: [-20, -180],
                        x: [0, (Math.random() - 0.5) * 160],
                        rotate: [0, Math.random() * 360],
                      }}
                      transition={{ duration: 1.5, ease: "easeOut", delay }}
                      className="absolute text-xl select-none"
                      style={{ left: `${left}%` }}
                    >
                      {Math.random() > 0.4 ? "💖" : "✨"}
                    </motion.div>
                  );
                })}
              </div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </section>
  );
}
