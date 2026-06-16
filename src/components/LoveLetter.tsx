/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, MailOpen, AlertCircle, Heart, Star } from "lucide-react";

export default function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="love-letter-section" className="relative py-24 px-4 md:px-8 z-20 overflow-hidden">
      
      {/* Whimsical backdrop glow bulbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-64 h-64 bg-rose-500/10 dark:bg-pink-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-3xl mx-auto text-center relative z-20">
        
        {/* Section Header */}
        <div className="mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-rose-500 bg-rose-500/10 px-4.5 py-1.5 rounded-full border border-rose-400/20">
            Confessions of Love
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-neutral-900 dark:text-white mt-4 tracking-tight">
            A Letter for You
          </h2>
          <p className="text-sm sm:text-base text-gray-500 dark:text-neutral-300 max-w-sm mx-auto mt-2 leading-relaxed">
            A romantic message sealed with digital love. Tap the envelope to unlock and read Habib's message.
          </p>
          <div className="w-16 h-1.5 bg-gradient-to-r from-rose-500 to-purple-600 rounded-full mx-auto mt-4" />
        </div>

        {/* Dynamic Interactive Envelope Envelope Stage */}
        <div className="relative flex justify-center items-center min-h-[380px] md:min-h-[420px]">
          
          <AnimatePresence mode="wait">
            {!isOpen ? (
              /* SEALED ENVELOPE DESIGN */
              <motion.div
                key="sealed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.3 } }}
                whileHover={{ scale: 1.03 }}
                onClick={() => setIsOpen(true)}
                className="w-full max-w-md p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-rose-200/60 dark:border-purple-950/40 shadow-2xl cursor-pointer flex flex-col items-center justify-center space-y-6 relative overflow-hidden group select-none"
              >
                {/* Floating ambient hearts */}
                <div className="absolute -top-10 -left-10 w-32 h-32 bg-rose-100/30 dark:bg-rose-950/20 rounded-full blur-xl group-hover:scale-120 transition-transform" />
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-purple-100/30 dark:bg-purple-950/20 rounded-full blur-xl group-hover:scale-120 transition-transform" />

                <div className="relative">
                  {/* Glowing letter box */}
                  <div className="w-20 h-20 rounded-full bg-rose-50 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-900/30 flex items-center justify-center text-rose-500 group-hover:scale-110 transition-transform duration-300 relative">
                    <Mail className="w-10 h-10 group-hover:rotate-6 transition-transform" />
                    <span className="absolute w-full h-full rounded-full border border-pink-400 animate-ping opacity-15" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-neutral-800 dark:text-neutral-100">
                    To My Dearest Wife, Afiii ❤️
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-widest text-rose-500 dark:text-pink-300 mt-1">
                    Sealed in 2023 • Tap to Open
                  </p>
                </div>

                <div className="pt-2">
                  <span className="px-5 py-2.5 rounded-full bg-gradient-to-r from-rose-500 to-purple-600 text-white text-xs font-bold shadow-md hover:shadow-lg transition-transform group-hover:scale-105 select-none">
                    💌 Open Letter
                  </span>
                </div>

                {/* Simulated Wax Stamp */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-rose-50 dark:bg-neutral-800/80 border border-rose-200/50 dark:border-neutral-700 px-3 py-1 rounded-full text-[10px] text-gray-500 font-semibold tracking-wide shadow-sm">
                  <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
                  <span>Habib's Sealed Love Stamp</span>
                </div>
              </motion.div>
            ) : (
              /* HANDWRITTEN LETTER OPENED DISPLAY */
              <motion.div
                key="opened"
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="w-full max-w-2xl bg-gradient-to-b from-amber-50 to-amber-100/90 dark:from-neutral-900 dark:to-neutral-900 border border-amber-200/50 dark:border-purple-950/50 rounded-3xl p-6 sm:p-12 shadow-2xl text-left relative overflow-hidden"
              >
                {/* Close Button back to letter */}
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-4 right-4 p-2 bg-amber-200/40 hover:bg-rose-500 hover:text-white dark:bg-neutral-800 rounded-full transition-all text-neutral-600 dark:text-gray-300 cursor-pointer text-xs font-bold"
                  title="Close Letter"
                >
                  <MailOpen className="w-4 h-4 inline mr-1" />
                  <span>Close letter</span>
                </button>

                {/* Hand-selected floral backgrounds/accents inside */}
                <div className="absolute top-2 left-6 text-amber-900/10 dark:text-white/5 pointer-events-none">
                  <Star className="w-16 h-16 fill-current" />
                </div>

                <div className="space-y-6 select-text max-h-[300px] sm:max-h-full overflow-y-auto pr-1">
                  
                  {/* Top Salutation */}
                  <div className="border-b border-amber-300/40 dark:border-neutral-800 pb-4">
                    <p className="font-serif italic text-lg sm:text-xl text-amber-900 dark:text-amber-400 font-bold">
                      My Dearest Afiii,
                    </p>
                    <p className="text-[10px] sm:text-xs font-mono font-medium text-amber-800/60 dark:text-gray-400 mt-1">
                      Our Journey Began: 2023
                    </p>
                  </div>

                  {/* Letter Body Paragraphs */}
                  <div className="font-serif italic text-base sm:text-lg text-amber-950 dark:text-neutral-200 leading-relaxed space-y-4">
                    <p>
                      Since 2023, every moment with you has been special. You brought joy, peace, and meaning into my life. Thank you for your love, care, and endless support.
                    </p>
                    <p>
                      No matter where life takes us, my heart will always belong to you, and only you. I thank Allah every day for guiding me to your heart.
                    </p>
                  </div>

                  {/* Sign off signature */}
                  <div className="pt-6 border-t border-amber-300/40 dark:border-neutral-800 flex flex-col items-end text-right">
                    <p className="font-serif italic text-base sm:text-lg text-amber-900 dark:text-amber-400 font-bold">
                      Forever Yours,
                    </p>
                    <p className="font-serif italic text-lg sm:text-2xl font-black text-rose-600 dark:text-rose-400 tracking-wide mt-1">
                      Habib ❤️
                    </p>
                  </div>

                </div>

                {/* Heart watermarks backgrounds inside bottom */}
                <div className="mt-8 flex justify-center items-center text-xs text-neutral-500 dark:text-neutral-400 select-none">
                  <div className="flex items-center gap-1 font-mono uppercase tracking-widest text-[9px] text-amber-800/45 dark:text-gray-500 font-semibold border border-amber-800/15 dark:border-neutral-800 p-2 rounded-full bg-amber-50/50">
                    <Heart className="w-3 h-3 text-rose-500 fill-current animate-pulse" />
                    <span>Written with Endless Love by Habib for Afiii</span>
                  </div>
                </div>

              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
}
