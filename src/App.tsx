/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Header from "./components/Header";
import FloatingHearts from "./components/FloatingHearts";
import Hero from "./components/Hero";
import AboutHer from "./components/AboutHer";
import TogetherCounter from "./components/TogetherCounter";
import MemoryChat from "./components/MemoryChat";
import LoveJar from "./components/LoveJar";
import Timeline from "./components/Timeline";
import Gallery from "./components/Gallery";
import LoveTrivia from "./components/LoveTrivia";
import WhyILoveYou from "./components/WhyILoveYou";
import LoveCoupons from "./components/LoveCoupons";
import LoveLetter from "./components/LoveLetter";
import FutureDreams from "./components/FutureDreams";
import MusicPlayer from "./components/MusicPlayer";
import SpecialQuote from "./components/SpecialQuote";
import PrivateSpace from "./components/PrivateSpace";
import { Heart, Stars } from "lucide-react";

export default function App() {
  // Turn on romantic dark mode by default for that magical, glowing evening look!
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showPrivateSpace, setShowPrivateSpace] = useState(false);

  // Sync theme changes with the document HTML node to enable 'dark:' class triggers
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  const handleScrollToJourney = () => {
    const element = document.getElementById("timeline-section");
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className={`min-h-screen relative font-sans transition-colors duration-500 overflow-x-hidden ${
      isDarkMode 
        ? "bg-neutral-950 text-gray-100" 
        : "bg-gradient-to-b from-rose-50/60 via-purple-50/40 to-rose-50/60 text-neutral-800"
    }`}>
      
      {/* 1. Interactive Floating Hearts background engine */}
      <FloatingHearts intensity={20} />

      {/* 2. Global Floating Brand Header & Mobile drawer */}
      <Header 
        isDarkMode={isDarkMode} 
        onToggleTheme={toggleTheme} 
        onOpenPrivateSpace={() => setShowPrivateSpace(true)} 
      />

      {/* 3. Hero landing block */}
      <Hero onScrollToTimeline={handleScrollToJourney} />

      {/* Spacer decoration */}
      <div className="w-full flex items-center justify-center py-6 select-none opacity-20">
        <Heart className="w-5 h-5 text-rose-500 fill-current mx-2" />
        <span className="w-24 h-0.5 bg-gradient-to-r from-transparent to-rose-500 rounded-full" />
        <Stars className="w-5 h-5 text-purple-500 col-span-2 mx-2" />
        <span className="w-24 h-0.5 bg-gradient-to-l from-transparent to-purple-500 rounded-full" />
        <Heart className="w-5 h-5 text-rose-500 fill-current mx-2" />
      </div>

      {/* 4. Love Counter counting milestones since 2023 */}
      <TogetherCounter />

      {/* 5. About her details, birthday card, custom message */}
      <AboutHer />

      {/* NEW: 5a. Authentic iMessage Chat Memory of the 2 conversations */}
      <MemoryChat />

      {/* NEW: 5b. Interactive Star-dust paper Love Jar thoughts */}
      <LoveJar />

      {/* 6. Story timeline showing Habib & Afiii milestones */}
      <Timeline />

      {/* 7. Memory photo wall with filter tabs and lightbox zoomer */}
      <Gallery />

      {/* NEW: 7a. Playful interactive Memory Trivia game */}
      <LoveTrivia />

      {/* 8. Glowing card bento: Reasons why Habib loves her */}
      <WhyILoveYou />

      {/* NEW: 8a. Redeemable Love Voucher cards for Afiii */}
      <LoveCoupons />

      {/* 9. Interactive sealed Love Letter reveal scroll */}
      <LoveLetter />

      {/* 10. Future dreams panel with Checklists */}
      <FutureDreams />

      {/* 11. Music Player section carrying audio controller */}
      <MusicPlayer />

      {/* 12. Elegant center quote backdrop */}
      <SpecialQuote />

      {showPrivateSpace && (
        <PrivateSpace onClose={() => setShowPrivateSpace(false)} />
      )}

      {/* PREMIUM CHERISHED FOOTER */}
      <footer className="relative border-t border-rose-150/20 dark:border-purple-950/40 bg-white/40 dark:bg-neutral-900/60 backdrop-blur-md py-12 px-4 text-center z-20">
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="flex items-center justify-center gap-2 select-none">
            <span className="w-8 h-0.5 bg-pink-300 dark:bg-pink-900/40 rounded-full" />
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500 animate-pulse" />
            <span className="w-8 h-0.5 bg-purple-300 dark:bg-purple-900/40 rounded-full" />
          </div>
          
          <p className="font-serif italic text-lg sm:text-xl font-bold bg-gradient-to-r from-rose-500 via-pink-600 to-purple-600 bg-clip-text text-transparent">
            "Habib  Afiii"
          </p>
          
          <p className="text-xs sm:text-sm font-semibold tracking-wide text-neutral-500 dark:text-neutral-400">
            Made with endless love by <span className="text-rose-500 font-bold">Habib</span> for <span className="text-purple-600 dark:text-pink-400 font-bold">Afiii</span> ❤️
          </p>

          <p className="text-[10px] font-mono tracking-widest text-neutral-400 dark:text-gray-600 uppercase pt-2">
            Written by Allah • Meant to Last Forever • Est. 2023
          </p>
        </div>
      </footer>

    </div>
  );
}
