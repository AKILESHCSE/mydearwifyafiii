/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Sparkles, Heart } from "lucide-react";
import { specialQuote } from "../data";

export default function SpecialQuote() {
  return (
    <section id="special-quote-section" className="relative py-20 px-4 md:px-8 z-20 text-center overflow-hidden">
      
      {/* Visual glowing bubbles around quote */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 bg-rose-500/5 dark:bg-pink-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-64 h-64 bg-purple-500/5 dark:bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto position-relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative px-6 py-12 sm:px-12 sm:py-16 rounded-[40px] bg-gradient-to-tr from-rose-500/5 via-pink-500/5 to-purple-500/5 border border-purple-100/50 dark:border-purple-950/40 backdrop-blur-md shadow-2xl overflow-hidden"
        >
          {/* Top Sparkling Star */}
          <div className="inline-flex items-center justify-center p-3 rounded-full bg-rose-50 dark:bg-neutral-800 border border-rose-100 dark:border-neutral-700 text-rose-500 shadow-md mb-6 relative">
            <Sparkles className="w-6 h-6 animate-spin-slow rotate-12 text-rose-500" />
            <span className="absolute w-full h-full rounded-full border border-pink-400 animate-ping opacity-10" />
          </div>

          {/* Master Display Quote serif rendering */}
          <blockquote className="font-serif italic text-3xl sm:text-5xl font-extrabold text-neutral-800 dark:text-neutral-100 leading-normal max-w-2xl mx-auto tracking-wide">
            "{specialQuote}"
          </blockquote>

          {/* Glowing bottom line indicator */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <span className="w-10 h-0.5 bg-rose-300 dark:bg-rose-900/40 rounded-full" />
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500 animate-pulse" />
            <span className="w-10 h-0.5 bg-purple-300 dark:bg-purple-900/40 rounded-full" />
          </div>

          {/* Faint gold corner particles */}
          <div className="absolute top-6 left-6 text-yellow-400/20 animate-pulse">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="absolute bottom-6 right-6 text-pink-400/20 animate-pulse" style={{ animationDelay: "1.5s" }}>
            <Sparkles className="w-5 h-5" />
          </div>

        </motion.div>
      </div>

    </section>
  );
}
