/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Wine, Sparkles, Heart, FileText, X, RefreshCw } from "lucide-react";

interface LoveNote {
  id: number;
  text: string;
}

const loveNotes: LoveNote[] = [
  { id: 1, text: "My dear Afiii, you are the blessing I thank Allah for in every single prayer. You are my serene peace. 🤲" },
  { id: 2, text: "No matter how tough or noisy the world gets outside, hearing your voice instantly makes everything beautiful. 🌸" },
  { id: 3, text: "I promise to always hold your hand tightly, guide us both with love, and care for you with each passing breath. 💍" },
  { id: 4, text: "I pray we grow old together, gray-haired and wrinkled, sitting side by side laughing at our sweet conversations! 👵👴" },
  { id: 5, text: "Afiii, since 2023 my heart has chosen its eternal home. It was meant to be only you, forever and ever. ❤️" },
  { id: 6, text: "Thank you for understanding me, supporting me, and being the warmest comfort on any busy day. You are my queen! 👑" },
  { id: 7, text: "You are not just my beloved; you are my best friend, my peaceful refuge, and my absolute favorite person to talk to. 💬" },
  { id: 8, text: "I hope you are smiling right now as you read this card! Your cute happy face is my favorite sight in the world. 🥰" },
  { id: 9, text: "May Allah protect you, keep you safe and blessed, and reunite us eternally in the beautiful gardens of Jannah. 🤲💚" },
  { id: 10, text: "I send you a massive virtual kiss and hug right now to keep your heart warm. You are my peace, Afiii! Same to you always. 😘" }
];

export default function LoveJar() {
  const [activeNote, setActiveNote] = useState<LoveNote | null>(null);
  const [isShaking, setIsShaking] = useState(false);

  const drawNote = () => {
    if (isShaking) return;
    
    setIsShaking(true);
    
    // Simulate glass jar shaking action before drawing
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * loveNotes.length);
      setActiveNote(loveNotes[randomIndex]);
      setIsShaking(false);
    }, 1200);
  };

  return (
    <section id="love-jar-section" className="relative py-20 px-4 md:px-8 z-20 overflow-hidden">
      
      {/* Background glow circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-rose-500/5 dark:bg-rose-500/10 blur-3xl pointer-events-none" />

      <div className="max-w-xl mx-auto text-center">
        
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-pink-500 bg-pink-500/10 dark:bg-pink-500/20 px-4.5 py-1.5 rounded-full border border-pink-400/20">
            Memory Jar
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white mt-4 tracking-tight">
            Our Virtual Love Jar
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 dark:text-gray-400 mt-2">
            Click the magical glass jar to shake and draw an interactive love note from Habib! 💌
          </p>
        </div>

        {/* Jar Visual Container */}
        <div className="relative flex flex-col items-center justify-center py-6 select-none">
          
          {/* Animated Glowing Ring backdrop */}
          <div className="absolute w-44 h-44 rounded-full bg-gradient-to-tr from-rose-400/15 via-purple-500/10 to-pink-500/15 blur-2xl animate-pulse pointer-events-none" />

          {/* The Jar Body (Interactive SVG or CSS illustration) */}
          <motion.div
            animate={isShaking ? {
              rotate: [0, -10, 10, -10, 10, -5, 5, 0],
              x: [0, -5, 5, -5, 5, -3, 3, 0],
              y: [0, -3, 3, -1, 1, 0]
            } : {}}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            onClick={drawNote}
            className="relative w-48 h-64 cursor-pointer group flex flex-col items-center justify-center p-3 rounded-t-[44px] rounded-b-[48px] bg-gradient-to-b from-white/20 via-white/5 to-white/10 dark:from-neutral-900/60 dark:via-neutral-900/20 dark:to-neutral-900/40 backdrop-blur-md border border-white/40 dark:border-purple-950/40 shadow-2xl before:content-[''] before:absolute before:top-0 before:w-24 before:h-4 before:bg-white/30 dark:before:bg-neutral-800 before:rounded-full before:border before:border-white/20"
          >
            {/* The neck notch lid */}
            <div className="absolute top-1 w-28 h-5 bg-gradient-to-r from-neutral-200 to-white dark:from-neutral-800 dark:to-neutral-700 border border-neutral-300 dark:border-purple-950/60 rounded-full shadow-inner flex items-center justify-center z-10" />

            {/* Simulated shining stars and paper rolls floating inside the jar */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
              {/* Paper Roll 1 */}
              <div className="absolute top-1/3 left-10 w-9 h-4 bg-pink-100 dark:bg-pink-950 border border-pink-400/50 rounded-full rotate-45 flex items-center justify-center shadow-sm">
                <Heart className="w-1.5 h-1.5 text-pink-500 fill-current" />
              </div>
              {/* Paper Roll 2 */}
              <div className="absolute top-1/2 right-12 w-9 h-4 bg-purple-100 dark:bg-purple-950 border border-purple-400/50 rounded-full -rotate-12 flex items-center justify-center shadow-sm">
                <Heart className="w-1.5 h-1.5 text-purple-400 fill-current" />
              </div>
              {/* Paper Roll 3 */}
              <div className="absolute bottom-1/4 left-1/3 w-9 h-4 bg-rose-100 dark:bg-rose-950 border border-rose-400/50 rounded-full rotate-12 flex items-center justify-center shadow-sm">
                <Heart className="w-1.5 h-1.5 text-rose-500 fill-current" />
              </div>

              {/* Heart floating icons */}
              <div className="absolute top-12 right-10 text-pink-400 opacity-40 animate-pulse">
                <Heart className="w-4 h-4 fill-current" />
              </div>
              <div className="absolute bottom-16 left-8 text-purple-400 opacity-40 animate-pulse" style={{ animationDelay: "1s" }}>
                <Heart className="w-3.5 h-3.5 fill-current" />
              </div>
            </div>

            {/* Custom label tags */}
            <div className="relative mt-8 bg-amber-500/10 backdrop-blur-sm border border-amber-500/20 px-3 py-1.5 rounded-xl flex items-center gap-1 text-center font-bold text-[10px] text-amber-600 dark:text-amber-300 uppercase tracking-widest shadow-inner">
              <Sparkles className="w-3 h-3 text-amber-500 animate-pulse hover:rotate-12" />
              <span>Sweet Love Tag</span>
            </div>

            {/* Tap Instructions label */}
            <div className="absolute bottom-5 text-[9px] font-bold uppercase tracking-widest text-neutral-400 dark:text-gray-500 group-hover:text-pink-500 dark:group-hover:text-pink-400 font-mono transition-colors">
              {isShaking ? "Shaking..." : "Tap to shake & draw"}
            </div>
          </motion.div>

        </div>

        {/* Note Overlay Reveal Modal */}
        <AnimatePresence>
          {activeNote && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-lg flex items-center justify-center p-4 z-50 overflow-hidden"
            >
              <motion.div
                initial={{ scale: 0.85, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.85, y: 30 }}
                transition={{ type: "spring", damping: 25, stiffness: 350 }}
                className="bg-gradient-to-b from-amber-50 to-orange-50 dark:from-neutral-900 dark:to-neutral-900 border-2 border-amber-500/30 dark:border-amber-500/20 rounded-[36px] max-w-md w-full p-6 sm:p-8 relative text-center shadow-2xl overflow-hidden before:content-[''] before:absolute before:inset-0 before:bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] before:from-amber-200/10 before:via-transparent before:to-transparent pointer-events-auto"
              >
                {/* Decorative sealed paper details */}
                <button
                  onClick={() => setActiveNote(null)}
                  className="absolute top-4 right-4 p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 text-gray-500 dark:text-gray-300 cursor-pointer active:scale-90 transition-all z-20"
                >
                  <X className="w-4.5 h-4.5" />
                </button>

                <div className="w-14 h-14 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto mb-6">
                  <FileText className="w-7 h-7 text-amber-600 dark:text-amber-400" />
                </div>

                <div className="text-[10px] font-mono tracking-[0.2em] text-amber-600 dark:text-amber-400 font-extrabold uppercase mb-2 select-none">
                  Folded Note from Habib
                </div>

                {/* Drawn Notebook Paper Quote styling */}
                <div className="relative bg-white dark:bg-neutral-950 border border-amber-500/10 rounded-2xl p-6 sm:p-8 min-h-[140px] flex items-center justify-center text-center shadow-inner">
                  {/* Notebook horizontal ruling guidelines */}
                  <div className="absolute top-0 bottom-0 left-6 border-l border-red-500/20 pointer-events-none" />

                  <p className="text-base sm:text-lg font-serif italic text-neutral-800 dark:text-gray-100 font-medium leading-relaxed leading-[1.8] tracking-wide relative pl-6">
                    "{activeNote.text}"
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-center gap-3">
                  <button
                    onClick={drawNote}
                    className="flex items-center gap-1.5 px-4.5 py-2.5 rounded-full text-xs font-bold text-amber-600 hover:text-amber-700 bg-amber-500/10 hover:bg-amber-500/15 border border-amber-500/15 active:scale-95 transition-all cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Draw Another Note</span>
                  </button>
                  <button
                    onClick={() => setActiveNote(null)}
                    className="px-5 py-2.5 rounded-full text-xs font-extrabold bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md active:scale-95 transition-all cursor-pointer"
                  >
                    Keep Note ❤️
                  </button>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
