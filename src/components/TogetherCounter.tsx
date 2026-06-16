/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Clock, Heart, Calendar } from "lucide-react";
import { LOVE_START_DATE } from "../data";

export default function TogetherCounter() {
  const [timePassed, setTimePassed] = useState({
    totalDays: 0,
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const startDate = new Date(LOVE_START_DATE);

    const calculateTimePassed = () => {
      const now = new Date();
      let diffMs = now.getTime() - startDate.getTime();

      if (diffMs < 0) {
        // Fallback if date is in the future
        diffMs = 0;
      }

      // 1. Total Days Together
      const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

      // 2. Break down into Years, Months, Days, Hours, Minutes, Seconds
      let years = now.getFullYear() - startDate.getFullYear();
      let months = now.getMonth() - startDate.getMonth();
      let days = now.getDate() - startDate.getDate();

      // Adjust negative days
      if (days < 0) {
        // Get last day of previous month
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
        months -= 1;
      }

      // Adjust negative months
      if (months < 0) {
        months += 12;
        years -= 1;
      }

      // Time elements
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const seconds = now.getSeconds();

      setTimePassed({
        totalDays,
        years,
        months,
        days,
        hours,
        minutes,
        seconds,
      });
    };

    calculateTimePassed();
    const interval = setInterval(calculateTimePassed, 1000);

    return () => clearInterval(interval);
  }, []);

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const unitBox = (value: number, label: string, colorClass: string) => (
    <div className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-2xl bg-white/5 dark:bg-black/10 border border-white/10 shadow-inner backdrop-blur-md">
      <span className={`text-2xl sm:text-3xl md:text-4xl font-bold font-mono tracking-tight ${colorClass} drop-shadow-md`}>
        {value.toString().padStart(2, "0")}
      </span>
      <span className="text-[10px] sm:text-xs font-medium text-purple-700/70 dark:text-pink-300/70 uppercase tracking-widest mt-1">
        {label}
      </span>
    </div>
  );

  return (
    <motion.section 
      id="love-counter-section"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={cardVariants}
      className="relative px-4 py-16 max-w-4xl mx-auto z-20"
    >
      {/* Background glow backdrops */}
      <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-rose-500/20 via-purple-600/20 to-pink-500/20 blur-3xl opacity-80 pointer-events-none" />

      <div className="relative bg-white/70 dark:bg-neutral-900/85 backdrop-blur-xl border border-rose-200/50 dark:border-purple-900/50 rounded-3xl p-6 sm:p-10 shadow-2xl text-center">
        
        {/* Animated Heart Badge */}
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-tr from-rose-400 to-pink-600 rounded-full shadow-lg hover:shadow-rose-400/50 text-white mb-6 relative">
          <Heart className="w-8 h-8 animate-pulse text-white" fill="currentColor" />
          <span className="absolute w-full h-full rounded-full border border-pink-400 animate-ping opacity-25" />
        </div>

        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-rose-500 via-pink-600 to-purple-600 bg-clip-text text-transparent mb-2">
          Forever & Always
        </h2>
        
        <p className="text-sm sm:text-base text-gray-600 dark:text-neutral-300 max-w-md mx-auto mb-8 font-medium">
          Counting every single breathtaking second of Habib ❤️ Afiii since the year we fell in love (2023).
        </p>

        {/* Days Together Jumbo display */}
        <div className="mb-10 p-6 rounded-3xl bg-gradient-to-br from-rose-500/5 via-pink-500/5 to-purple-500/5 border border-purple-100 dark:border-purple-950 shadow-inner">
          <span className="text-5xl sm:text-7xl font-black bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 bg-clip-text text-transparent tracking-tight font-sans block">
            {timePassed.totalDays.toLocaleString()}
          </span>
          <span className="text-xs sm:text-sm font-semibold tracking-widest text-pink-600 dark:text-pink-400 uppercase mt-2 block">
            Beautiful Days Together
          </span>
        </div>

        {/* Breakdown counters */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3 sm:gap-4 max-w-3xl mx-auto">
          {unitBox(timePassed.years, "Years", "text-rose-500 dark:text-rose-400")}
          {unitBox(timePassed.months, "Months", "text-pink-500 dark:text-pink-400")}
          {unitBox(timePassed.days, "Days", "text-purple-500 dark:text-purple-400")}
          {unitBox(timePassed.hours, "Hours", "text-violet-500 dark:text-violet-400")}
          {unitBox(timePassed.minutes, "Minutes", "text-fuchsia-500 dark:text-fuchsia-400")}
          {unitBox(timePassed.seconds, "Seconds", "text-rose-600 dark:text-rose-300 animate-pulse")}
        </div>

        {/* Sweet footer inside card */}
        <div className="mt-8 flex items-center justify-center gap-2 text-xs font-semibold text-rose-500 dark:text-pink-300 bg-rose-50/50 dark:bg-pink-950/20 py-2.5 px-5 rounded-full w-fit mx-auto border border-rose-100 dark:border-pink-900/30">
          <Calendar className="w-3.5 h-3.5" />
          <span>Our Journey Started: January 1, 2023</span>
        </div>

      </div>
    </motion.section>
  );
}
