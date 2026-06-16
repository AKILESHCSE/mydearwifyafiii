/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Sun, Moon, Heart } from "lucide-react";

interface HeaderProps {
  isDarkMode: boolean;
  onToggleTheme: () => void;
  onOpenPrivateSpace: () => void;
}

export default function Header({ isDarkMode, onToggleTheme, onOpenPrivateSpace }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const menuItems = [
    { label: "About Her", id: "about-her-section" },
    { label: "Story", id: "timeline-section" },
    { label: "Memories", id: "gallery-section" },
    { label: "Why I Love You", id: "why-i-love-you-section" },
    { label: "Dreams", id: "future-dreams-section" },
  ];

  return (
    <nav className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
      scrolled 
        ? "py-3 bg-white/70 dark:bg-neutral-900/80 backdrop-blur-md border-b border-rose-100/40 dark:border-purple-950/20 shadow-md" 
        : "py-5 bg-transparent"
    }`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 flex items-center justify-between">
        
        {/* Love Brand Logo */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 cursor-pointer select-none"
        >
          <span className="font-serif italic font-extrabold text-lg sm:text-xl bg-gradient-to-r from-rose-500 via-pink-600 to-purple-600 bg-clip-text text-transparent">
            Habib
          </span>
          <Heart className="w-4 h-4 text-rose-500 fill-rose-500 animate-pulse" />
          <span className="font-serif italic font-extrabold text-lg sm:text-xl bg-gradient-to-r from-rose-500 via-pink-600 to-purple-600 bg-clip-text text-transparent">
            Afiii
          </span>
        </div>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-6">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-sm font-bold text-neutral-600 dark:text-neutral-300 hover:text-rose-500 dark:hover:text-pink-400 cursor-pointer transition-colors"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Action Button & Theme Switch */}
        <div className="flex items-center gap-3 sm:gap-4">
          
          {/* PRIVATE SPACE PREMIUM TRIGGER */}
          <button
            onClick={onOpenPrivateSpace}
            className="py-2 sm:py-2.5 px-3 sm:px-4 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-600 to-purple-600 hover:from-rose-600 hover:to-purple-700 text-white font-extrabold text-xs sm:text-sm flex items-center gap-1.5 shadow-[0_0_20px_rgba(244,63,94,0.35)] active:scale-95 transition-all duration-300 cursor-pointer border border-rose-400/20"
          >
            <Heart className="w-3.5 h-3.5 fill-white animate-pulse shrink-0" />
            <span className="font-extrabold">Private Space ❤️</span>
          </button>
          
          {/* THEME SWITCH CONTROL */}
          <button
            onClick={onToggleTheme}
            className="p-2.5 rounded-2xl bg-rose-50 hover:bg-rose-100 dark:bg-black/15 dark:hover:bg-black/25 text-rose-500 dark:text-pink-300 border border-rose-100 dark:border-purple-950 flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer shadow-sm relative group"
            title="Switch Theme"
          >
            <AnimatePresence mode="wait">
              {isDarkMode ? (
                <motion.div
                  key="dark"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon className="w-4.5 h-4.5" />
                </motion.div>
              ) : (
                <motion.div
                  key="light"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun className="w-4.5 h-4.5" />
                </motion.div>
              )}
            </AnimatePresence>
            
            <span className="absolute top-11 right-0 scale-0 group-hover:scale-100 pointer-events-none transition-transform bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-[10px] uppercase font-bold py-1 px-2.5 rounded-md whitespace-nowrap shadow-md">
              {isDarkMode ? "Sakura Light" : "Dusk Dark"}
            </span>
          </button>

          {/* Hamburger Menu on Mobile */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2.5 rounded-2xl bg-neutral-50 hover:bg-neutral-150 dark:bg-neutral-800 dark:hover:bg-neutral-750 text-neutral-600 dark:text-neutral-300 transition-colors cursor-pointer border border-neutral-100/50 dark:border-neutral-800"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

        </div>

      </div>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white/95 dark:bg-neutral-950/95 border-b border-rose-100/30 dark:border-purple-950/30 overflow-hidden"
          >
            <div className="px-5 py-6 space-y-4 flex flex-col items-stretch">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="py-2.5 text-left text-base font-bold text-neutral-750 dark:text-neutral-100 border-b border-dashed border-gray-100 dark:border-neutral-900 cursor-pointer active:text-rose-500 transition-colors"
                >
                  {item.label}
                </button>
              ))}

              {/* Mobile Drawer Private Space Button */}
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenPrivateSpace();
                }}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-600 to-purple-600 text-white font-extrabold text-center text-sm flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(244,63,94,0.3)] active:scale-95 duration-200 cursor-pointer border border-rose-400/10"
              >
                <Heart className="w-4 h-4 fill-white animate-pulse" />
                <span>Private Space ❤️</span>
              </button>
              
              {/* Counter Quicklink summary inside mobile drawer */}
              <div className="flex items-center gap-1 text-[11px] font-bold text-pink-500 bg-pink-50 dark:bg-pink-950/20 p-3 rounded-2xl border border-pink-100 dark:border-pink-900/30 select-none">
                <Heart className="w-3.5 h-3.5 fill-current animate-pulse" />
                <span>Habib ❤️ Afiii Forever Together</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </nav>
  );
}
