/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Map, Home, Sparkles, Camera, CheckSquare } from "lucide-react";
import { futureDreams } from "../data";

// Helper component for dynamic icon selection
function DreamIcon({ iconName, className }: { iconName: string; className: string }) {
  switch (iconName) {
    case "Map":
      return <Map className={className} />;
    case "Home":
      return <Home className={className} />;
    case "Sparkles":
      return <Sparkles className={className} />;
    case "Camera":
      return <Camera className={className} />;
    default:
      return <Sparkles className={className} />;
  }
}

export default function FutureDreams() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 25 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <section id="future-dreams-section" className="relative py-20 px-4 md:px-8 z-20">
      
      {/* Background glow backdrops */}
      <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-pink-400/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-purple-600 bg-purple-500/10 px-4.5 py-1.5 rounded-full border border-purple-400/20">
            Our Tomorrow
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-neutral-900 dark:text-white mt-4 tracking-tight">
            Our Future Dreams
          </h2>
          <p className="text-sm sm:text-base text-gray-500 dark:text-neutral-300 max-w-md mx-auto mt-2 leading-relaxed">
            Beautiful plans, milestones, and dreams we resolve to fulfill beside each other under Allah's warm blessings.
          </p>
          <div className="w-16 h-1.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto mt-4" />
        </div>

        {/* Bento/Modern Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 cursor-default"
        >
          {futureDreams.map((dream) => (
            <motion.div
              key={dream.id}
              variants={cardVariants}
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 20px 35px -10px rgba(139, 92, 246, 0.15)"
              }}
              className="p-6 sm:p-8 rounded-3xl bg-white/70 dark:bg-neutral-900/60 backdrop-blur-md border border-neutral-100 dark:border-neutral-800 shadow-lg flex items-start gap-4 sm:gap-5 relative group overflow-hidden transition-all duration-300"
            >
              
              {/* Left Column icon */}
              <div className="flex-shrink-0">
                <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${dream.color} flex items-center justify-center p-3 shadow-inner`}>
                  <DreamIcon iconName={dream.icon} className="w-6 h-6" />
                </div>
              </div>

              {/* Right Column Text */}
              <div className="space-y-2 grow">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg sm:text-xl font-bold text-neutral-800 dark:text-neutral-100 tracking-tight">
                    {dream.title}
                  </h3>
                  
                  {/* Glowing Cute Checked Status */}
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                    <CheckSquare className="w-3.5 h-3.5" />
                    <span className="uppercase tracking-wider">Dreaming</span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-300 leading-relaxed font-medium">
                  {dream.description}
                </p>

                {/* Simulated check action inside dream */}
                <div className="pt-2 text-[11px] font-semibold text-rose-500 dark:text-pink-300 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Sparkles className="w-3 h-3" />
                  <span>"With Allah's permission, we will build this together."</span>
                </div>
              </div>

              {/* Faint watermark graphic decoration in card bg */}
              <div className="absolute right-3 bottom-3 opacity-2.5 group-hover:opacity-5 text-purple-900 dark:text-white transition-opacity duration-300 pointer-events-none">
                <DreamIcon iconName={dream.icon} className="w-16 h-16" />
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
