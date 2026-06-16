/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Gift, HeartHandshake, Compass, Infinity as InfinityIcon, Sparkles } from "lucide-react";
import { timelineEvents } from "../data";

// Helper component to render icons dynamically
function TimelineIcon({ iconName }: { iconName: string }) {
  const cn = "w-5 h-5 text-white";
  switch (iconName) {
    case "Gift":
      return <Gift className={cn} />;
    case "HeartHandshake":
      return <HeartHandshake className={cn} />;
    case "Compass":
      return <Compass className={cn} />;
    case "Infinity":
      return <InfinityIcon className={cn} />;
    default:
      return <Sparkles className={cn} />;
  }
}

export default function Timeline() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25
      }
    }
  };

  return (
    <section id="timeline-section" className="relative py-20 px-4 md:px-8 z-20 bg-gradient-to-b from-transparent via-rose-500/5 to-transparent">
      
      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-purple-600 bg-purple-500/10 px-4.5 py-1.5 rounded-full border border-purple-400/20">
            Our Love Chronicle
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-neutral-900 dark:text-white mt-4 tracking-tight">
            Our Story Timeline
          </h2>
          <p className="text-sm sm:text-base text-gray-500 dark:text-neutral-300 max-w-md mx-auto mt-2">
            A chronological timeline of milestones written in heaven, blooming on earth.
          </p>
          <div className="w-16 h-1.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto mt-4" />
        </div>

        {/* Timeline body wrapper */}
        <div className="relative">
          
          {/* Vertical central path line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 md:-translate-x-1/2 bg-gradient-to-b from-rose-200 via-purple-300 to-rose-300 dark:from-rose-950/20 dark:via-purple-900/30 dark:to-rose-950/20 shadow-sm" />

          {/* Staggered Event cards */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-12 md:space-y-16"
          >
            {timelineEvents.map((event, index) => {
              const isEven = index % 2 === 0;

              return (
                <div 
                  key={event.id}
                  className="relative flex flex-col md:flex-row items-stretch md:items-center w-full"
                >
                  {/* Left Side container (Even events on left, Odd empty on left in desktop) */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 md:pr-12 md:text-right flex justify-end flex-col items-start md:items-end ${
                    isEven ? "md:opacity-100" : "md:hidden"
                  }`}>
                    {isEven && (
                      <motion.div 
                        variants={{
                          hidden: { opacity: 0, x: -50 },
                          visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } }
                        }}
                        className="bg-white/60 dark:bg-neutral-900/70 backdrop-blur-md rounded-3xl p-6 border border-rose-100 dark:border-neutral-800 shadow-lg relative w-full hover:shadow-xl hover:border-rose-200 dark:hover:border-purple-900/30 transition-all duration-300"
                        style={{ boxShadow: `0 10px 30px -10px ${event.glowingColor}` }}
                      >
                        <span className="text-xs font-bold text-pink-500 dark:text-pink-400 block mb-1">
                          {event.date}
                        </span>
                        <h3 className="text-xl font-bold text-neutral-800 dark:text-neutral-100">
                          {event.title}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-neutral-300 mt-2 leading-relaxed">
                          {event.description}
                        </p>
                      </motion.div>
                    )}
                  </div>

                  {/* Bullet Center Indicator */}
                  <div className="absolute left-4 md:left-1/2 top-4 md:top-1/2 -translate-y-1/2 -translate-x-1/2 z-30 flex items-center justify-center">
                    {/* Ring Halo with pulsing heartbeat action */}
                    <div className="relative flex items-center justify-center">
                      <span className="absolute w-12 h-12 rounded-full animate-ping opacity-30 border border-rose-400" style={{ animationDuration: "3s" }} />
                      <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-rose-500 via-pink-500 to-purple-600 shadow-lg border-4 border-white dark:border-neutral-950 flex items-center justify-center">
                        <TimelineIcon iconName={event.icon} />
                      </div>
                    </div>
                  </div>

                  {/* Right Side container (Odd events on right, Even empty in desktop) */}
                  <div className={`w-full md:w-1/2 pl-12 md:text-left flex justify-start flex-col items-start ${
                    !isEven ? "md:opacity-100" : "md:-z-10"
                  }`}>
                    {(!isEven || window.innerWidth < 768) && (
                      <motion.div 
                        variants={{
                          hidden: { opacity: 0, x: 50 },
                          visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } }
                        }}
                        className={`bg-white/60 dark:bg-neutral-900/70 backdrop-blur-md rounded-3xl p-6 border border-rose-100 dark:border-neutral-800 shadow-lg relative w-full hover:shadow-xl hover:border-rose-200 dark:hover:border-purple-900/30 transition-all duration-300 ${
                          !isEven ? "" : "md:hidden" /* Safeguard show on mobile even if even */
                        }`}
                        style={{ boxShadow: `0 10px 30px -10px ${event.glowingColor}` }}
                      >
                        <span className="text-xs font-bold text-purple-500 dark:text-purple-400 block mb-1">
                          {event.date}
                        </span>
                        <h3 className="text-xl font-bold text-neutral-800 dark:text-neutral-100">
                          {event.title}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-neutral-300 mt-2 leading-relaxed">
                          {event.description}
                        </p>
                      </motion.div>
                    )}
                  </div>

                </div>
              );
            })}
          </motion.div>

        </div>

      </div>
    </section>
  );
}
