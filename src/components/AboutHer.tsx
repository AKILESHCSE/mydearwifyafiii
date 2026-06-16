/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Gift, Heart, Sparkles, User } from "lucide-react";
import portraitImg from "../assets/images/afiii_portrait_1781593992741.jpg";

export default function AboutHer() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: "easeOut" } 
    },
  };

  return (
    <section id="about-her-section" className="relative py-20 px-4 md:px-8 z-20 overflow-hidden">
      
      {/* Visual background accents */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-48 h-96 bg-gradient-to-r from-pink-400/10 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-48 h-96 bg-gradient-to-l from-purple-400/10 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-pink-500 bg-pink-500/10 px-4.5 py-1.5 rounded-full border border-pink-400/20">
            About Her
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-neutral-900 dark:text-white mt-4 tracking-tight">
            The Queen of My Heart
          </h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-rose-500 to-purple-600 rounded-full mx-auto mt-4" />
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center"
        >
          {/* Portrait Column */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-5 flex justify-center"
          >
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 group">
              {/* Spinning floral/star background border */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-pink-400 via-rose-500 to-purple-600 animate-[spin_20s_linear_infinite] p-1 shadow-xl opacity-90 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-2.5 rounded-full bg-white dark:bg-neutral-950" />
              <div className="absolute inset-3.5 rounded-full overflow-hidden border border-rose-100 dark:border-neutral-800">
                <img 
                  src={portraitImg} 
                  alt="Afiii Portrait" 
                  className="w-full h-full object-cover select-none transition-transform duration-700 ease-out group-hover:scale-108"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Glowing flower floating icons */}
              <motion.div 
                className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white p-2.5 rounded-full shadow-lg border-2 border-white dark:border-neutral-950"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <Gift className="w-4.5 h-4.5" />
              </motion.div>

              <motion.div 
                className="absolute -bottom-1.5 -left-1.5 bg-purple-600 text-white p-2.5 rounded-full shadow-lg border-2 border-white dark:border-neutral-950"
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              >
                <Heart className="w-4.5 h-4.5 fill-current" />
              </motion.div>
            </div>
          </motion.div>

          {/* Words Column */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-7 space-y-6 text-center md:text-left"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                <span className="text-2xl sm:text-3xl font-black tracking-tight text-neutral-800 dark:text-neutral-100">
                  Afiii
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-300 text-xs font-semibold">
                  <User className="w-3.5 h-3.5" />
                  <span>My Beloved Wife</span>
                </span>
              </div>

              <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-neutral-500 dark:text-gray-300 bg-neutral-100 dark:bg-neutral-800/60 px-4 py-2 rounded-2xl w-fit">
                <User className="w-4.5 h-4.5 text-rose-500" />
                <span className="text-gray-600 dark:text-gray-300">Name: <strong className="text-neutral-900 dark:text-neutral-100">Afiii</strong></span>
                <span className="text-gray-300 dark:text-gray-700">|</span>
                <Gift className="w-4.5 h-4.5 text-purple-500" />
                <span className="text-gray-600 dark:text-gray-300">Birthday: <strong className="text-neutral-900 dark:text-neutral-100">04 August 2000</strong></span>
              </div>
            </div>

            {/* Glowing Message Box */}
            <div className="relative p-7 rounded-3xl bg-white/40 dark:bg-neutral-900/60 border border-rose-100 dark:border-purple-950/50 backdrop-blur-md shadow-lg text-left">
              <div className="absolute top-4 right-4 text-rose-400">
                <Sparkles className="w-5 h-5 opacity-40" />
              </div>
              
              <h3 className="text-sm font-bold uppercase tracking-widest text-purple-600 dark:text-pink-400 mb-3">
                Habib's Special Message:
              </h3>
              
              <blockquote className="text-base sm:text-lg italic font-medium text-neutral-800 dark:text-neutral-200 leading-relaxed font-sans border-l-4 border-rose-400 pl-4 py-1">
                "You are the most precious gift in my life. Thank you for filling my world with love, happiness, and countless beautiful memories. Forever yours. ❤️"
              </blockquote>

              <div className="mt-4 flex items-center justify-end gap-1.5 text-xs font-bold text-rose-500 dark:text-pink-400">
                <span>With Love, Habib</span>
                <Heart className="w-3.5 h-3.5 fill-current" />
              </div>
            </div>

            {/* Cute mini cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-rose-500/5 to-transparent border border-rose-100/30 dark:border-rose-950/20 text-center md:text-left">
                <p className="text-xl sm:text-2xl font-extrabold text-rose-500">2023</p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">When Our Hearts Aligned</p>
              </div>
              <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-500/5 to-transparent border border-purple-100/30 dark:border-purple-950/20 text-center md:text-left">
                <p className="text-xl sm:text-2xl font-extrabold text-purple-500">100%</p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">Endless Pure Devotion</p>
              </div>
            </div>

          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
