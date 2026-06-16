/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Sparkles, Heart } from "lucide-react";
import { loveReasons } from "../data";

export default function WhyILoveYou() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <section id="why-i-love-you-section" className="relative py-20 px-4 md:px-8 z-20 overflow-hidden bg-rose-500/5">
      
      {/* Decorative ambient background flares */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500/10 dark:bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-rose-500/10 dark:bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl w-full mx-auto relative z-20">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-pink-500 bg-pink-500/10 px-4.5 py-1.5 rounded-full border border-pink-400/20">
            Infinite Blessings
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-neutral-900 dark:text-white mt-4 tracking-tight">
            Reasons Why I Love You
          </h2>
          <p className="text-sm sm:text-base text-gray-500 dark:text-neutral-300 max-w-md mx-auto mt-2 leading-relaxed">
            Five deep reflections on what makes life beside you absolute perfection.
          </p>
          <div className="w-16 h-1.5 bg-gradient-to-r from-rose-500 to-purple-600 rounded-full mx-auto mt-4" />
        </div>

        {/* Staggered cards grid layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {loveReasons.map((reason, index) => {
            // Pick a matching gradient base for each card to create rhythm
            const gradients = [
              "from-rose-50 via-pink-50/50 to-white dark:from-neutral-900 dark:via-rose-950/20 dark:to-neutral-900 border-rose-200/50 dark:border-rose-900/30",
              "from-purple-50 via-lavender-50/30 to-white dark:from-neutral-900 dark:via-purple-950/20 dark:to-neutral-900 border-purple-200/50 dark:border-purple-900/30",
              "from-rose-50 via-rose-100/10 to-white dark:from-neutral-900 dark:via-pink-950/10 dark:to-neutral-900 border-rose-200/50 dark:border-rose-900/30",
              "from-violet-50 via-purple-100/10 to-white dark:from-neutral-900 dark:via-violet-950/20 dark:to-neutral-900 border-violet-200/50 dark:border-violet-900/30",
              "from-rose-50 via-purple-50/50 to-white dark:from-neutral-900 dark:via-pink-950/20 dark:to-neutral-900 border-rose-250/50 dark:border-purple-900/40",
            ];

            return (
              <motion.div
                key={reason.id}
                variants={cardVariants}
                whileHover={{ 
                  y: -10, 
                  scale: 1.03,
                  boxShadow: "0 20px 40px -15px rgba(244, 63, 94, 0.25)" 
                }}
                className={`p-6 rounded-3xl border bg-gradient-to-br ${gradients[index % gradients.length]} shadow-md flex flex-col items-center justify-between text-center relative overflow-hidden group min-h-[220px] transition-all duration-300 backdrop-blur-md`}
              >
                {/* Micro floating stars in card corner */}
                <span className="absolute top-3 right-3 text-rose-500/10 group-hover:text-rose-500/40 transition-colors duration-300">
                  <Sparkles className="w-4 h-4" />
                </span>

                {/* Animated illustration circle */}
                <div className="relative mb-5 flex items-center justify-center">
                  {/* Rotating heart outline */}
                  <div className="absolute inset-0 rounded-full bg-rose-500/5 scale-120 animate-pulse group-hover:scale-135 transition-transform" />
                  <div className="w-16 h-16 rounded-2xl bg-white dark:bg-neutral-800 shadow-sm border border-neutral-100 dark:border-neutral-700/60 flex items-center justify-center text-3xl select-none transform group-hover:rotate-6 transition-transform duration-300">
                    {reason.illustration}
                  </div>
                </div>

                {/* Main reason text */}
                <p className="text-sm font-semibold text-neutral-800 dark:text-neutral-200 font-sans tracking-wide leading-relaxed grow flex items-center justify-center z-10">
                  {reason.text}
                </p>

                {/* Micro Heart bullet indicator in footer of card */}
                <div className="mt-4 flex justify-center items-center">
                  <Heart className="w-4 h-4 text-rose-500 fill-rose-500/20 group-hover:fill-rose-500 group-hover:scale-110 transition-all duration-300" />
                </div>

                {/* Glow reflex glass line */}
                <span className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-rose-400 via-pink-500 to-purple-600 transition-transform origin-left scale-x-0 group-hover:scale-x-100 duration-500" />
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
