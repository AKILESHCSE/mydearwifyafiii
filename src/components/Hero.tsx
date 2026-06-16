/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Heart, ChevronDown, Sparkles } from "lucide-react";
import coupleImg from "../assets/images/couple_illustration_1781593816554.jpg";

interface HeroProps {
  onScrollToTimeline: () => void;
}

export default function Hero({ onScrollToTimeline }: HeroProps) {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-16 px-4 md:px-8 overflow-hidden z-20">
      
      {/* Decorative ambient glowing circles */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-pink-400/10 dark:bg-pink-600/10 blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-purple-400/10 dark:bg-purple-600/10 blur-3xl pointer-events-none animate-pulse" style={{ animationDelay: "2s" }} />

      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-20">
        
        {/* Left Side: Text content */}
        <motion.div 
          className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left space-y-6"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          {/* Heart Star badge */}
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-rose-50 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-900/30 text-rose-500 text-xs font-semibold uppercase tracking-widest w-fit mx-auto lg:mx-0 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 rotate-12" />
            <span>Blessed by Allah</span>
            <Sparkles className="w-3.5 h-3.5" />
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-none text-neutral-900 dark:text-white">
            <span className="block mb-2 bg-gradient-to-r from-rose-500 via-pink-600 to-purple-600 bg-clip-text text-transparent">
              Habib
            </span>
            <span className="inline-flex items-center gap-3">
              <Heart className="w-8 h-8 sm:w-12 sm:h-12 text-rose-500 fill-rose-500 animate-pulse inline-block" /> 
              Afiii
            </span>
          </h1>

          <p className="text-lg sm:text-2xl font-medium text-purple-950/80 dark:text-purple-200/90 tracking-wide font-sans leading-relaxed">
            "A Love Story Written by Allah, Meant to Last Forever."
          </p>

          <p className="text-sm sm:text-base text-gray-500 dark:text-neutral-300 max-w-lg mx-auto lg:mx-0 leading-relaxed">
            Welcome to our little magical space. Built to hold our smiles, cherish our memories, and project our beautiful dreams as we journey hand-in-hand.
          </p>

          {/* Action Button */}
          <div className="pt-4 flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <motion.button
              onClick={onScrollToTimeline}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(244, 63, 94, 0.4)" }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-gradient-to-r from-rose-500 via-pink-600 to-purple-600 text-white font-bold rounded-full shadow-lg text-sm sm:text-base tracking-wide flex items-center gap-2 cursor-pointer transition-all border-b-2 border-purple-700/40"
            >
              <span>Our Journey</span>
              <ChevronDown className="w-4 h-4 animate-bounce" />
            </motion.button>
            
            <span className="text-xs text-pink-500/80 dark:text-pink-300/80 font-semibold tracking-wider uppercase">
              Est. 2023 ❤️
            </span>
          </div>
        </motion.div>

        {/* Right Side: Visual Couple Portrait Frame */}
        <motion.div 
          className="lg:col-span-5 flex justify-center items-center"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        >
          <div className="relative w-72 h-96 sm:w-80 sm:h-[420px] md:w-[350px] md:h-[480px]">
            {/* Rainbow glow rings in back */}
            <div className="absolute inset-0 rounded-[40px] bg-gradient-to-tr from-rose-400 via-purple-500 to-pink-500 -rotate-3 blur-md scale-102 opacity-80" />
            <div className="absolute inset-0 rounded-[40px] bg-gradient-to-bl from-amber-300 via-pink-500 to-indigo-600 rotate-6 blur-lg opacity-40 scale-105" />

            {/* Inner Content Frame */}
            <div className="absolute inset-0 rounded-[40px] overflow-hidden border-4 border-white/90 dark:border-neutral-800/90 shadow-2xl bg-neutral-900/5 backdrop-blur-md">
              <img 
                src={coupleImg} 
                alt="Habib and Afiii" 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110 select-none"
                referrerPolicy="no-referrer"
              />
              
              {/* Soft overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />

              {/* Heart Badge Floating Over Picture */}
              <div className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 backdrop-blur-md px-3.5 py-1 rounded-full border border-white/30 text-white text-[11px] font-bold flex items-center gap-1.5 select-none transition-colors">
                <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500 animate-pulse" />
                <span>Habib & Afiii</span>
              </div>

              {/* Picture Label Overlay */}
              <div className="absolute bottom-6 left-6 right-6 text-white text-left">
                <p className="text-[10px] font-bold uppercase tracking-widest text-pink-400">Our Illustration</p>
                <p className="text-lg font-black tracking-tight leading-tight mt-0.5">Custom Studio Ghibli Theme</p>
                <p className="text-xs text-gray-200/90 mt-1 font-medium">Habib ❤️ Afiii standing together in a magical, warm forest.</p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
