/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, Send, Sparkles, Heart, RefreshCw, Smile } from "lucide-react";

interface Message {
  sender: "afiii" | "habib";
  text: string;
  heartBelow?: boolean;
}

const conversation1: Message[] = [
  { sender: "afiii", text: "Siri epo" },
  { sender: "habib", text: "😂😂😂" },
  { sender: "afiii", text: "😂😂😂" },
  { sender: "habib", text: "😂😂😂" },
  { sender: "afiii", text: "I love you habib" },
  { sender: "habib", text: "I love you afii", heartBelow: true },
  { sender: "afiii", text: "I love you da" },
  { sender: "habib", text: "I love you to di" },
  { sender: "afiii", text: "I kiss you" },
  { sender: "afiii", text: "I hug you" },
  { sender: "afiii", text: "I miss you" },
  { sender: "habib", text: "Same to you" },
];

const conversation2: Message[] = [
  { sender: "afiii", text: "Sapptiya Habib? ❤️ (Have you eaten, Habib?)" },
  { sender: "habib", text: "Sapptan di, you had food? My pathma 💕" },
  { sender: "afiii", text: "Aama da, thank god. Missed you so much today 🥺" },
  { sender: "habib", text: "Miss you more di! Countdown starts every second until we are together forever" },
  { sender: "afiii", text: "Yes da. I am always praying for you in every namaz 🤲" },
  { sender: "habib", text: "InshaAllah very soon! You are my answered prayer. Love you infinitely!" },
  { sender: "afiii", text: "Love you too, my everything. ❤️" },
];

export default function MemoryChat() {
  const [activeTab, setActiveTab] = useState<"chat1" | "chat2">("chat1");
  const [displayedMessages, setDisplayedMessages] = useState<Message[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [floatingEmojis, setFloatingEmojis] = useState<{ id: number; symbol: string; x: number; y: number }[]>([]);

  const activeMessages = activeTab === "chat1" ? conversation1 : conversation2;

  // Handles staggered appearance of chat bubbles
  useEffect(() => {
    setDisplayedMessages([]);
    setCurrentIndex(0);
  }, [activeTab]);

  useEffect(() => {
    if (!isPlaying) return;

    if (currentIndex < activeMessages.length) {
      const delay = activeMessages[currentIndex].text.includes("😂😂") ? 700 : 1200;
      const timer = setTimeout(() => {
        setDisplayedMessages((prev) => [...prev, activeMessages[currentIndex]]);
        setCurrentIndex((prev) => prev + 1);
      }, delay);
      return () => clearTimeout(timer);
    } else {
      setIsPlaying(false);
    }
  }, [currentIndex, isPlaying, activeMessages]);

  const handleRestart = () => {
    setDisplayedMessages([]);
    setCurrentIndex(0);
    setIsPlaying(true);
  };

  const spawnEmoji = (symbol: string) => {
    const id = Date.now() + Math.random();
    const x = 20 + Math.random() * 60; // percentage
    const y = 80 + Math.random() * 10;
    setFloatingEmojis((prev) => [...prev, { id, symbol, x, y }]);
    setTimeout(() => {
      setFloatingEmojis((prev) => prev.filter((item) => item.id !== id));
    }, 2500);
  };

  return (
    <section id="conversations-section" className="relative py-20 px-4 md:px-8 z-20">
      {/* Background magical glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-purple-500/5 dark:bg-purple-600/10 blur-3xl pointer-events-none" />

      <div className="max-w-xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-purple-600 bg-purple-500/10 dark:bg-purple-500/20 px-4.5 py-1.5 rounded-full border border-purple-400/20">
            Sweet Chat History
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white mt-4 tracking-tight">
            Our Happy Conversations
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 dark:text-gray-400 mt-2">
            Replaying the beautiful, authentic moments of our hearts aligned
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setActiveTab("chat1")}
            className={`px-4.5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all relative ${
              activeTab === "chat1"
                ? "bg-gradient-to-r from-rose-500 to-purple-600 text-white shadow-md shadow-rose-500/10"
                : "bg-white/40 dark:bg-neutral-900/60 text-slate-600 dark:text-slate-300 border border-rose-100 dark:border-purple-950/20"
            }`}
          >
            Memorable Laughs 💬
          </button>
          <button
            onClick={() => setActiveTab("chat2")}
            className={`px-4.5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all relative ${
              activeTab === "chat2"
                ? "bg-gradient-to-r from-rose-500 to-purple-600 text-white shadow-md shadow-rose-500/10"
                : "bg-white/40 dark:bg-neutral-900/60 text-slate-600 dark:text-slate-300 border border-rose-100 dark:border-purple-950/20"
            }`}
          >
            Care & Duas 🤲
          </button>
        </div>

        {/* Phone mock-up screen */}
        <div className="border border-rose-100 dark:border-purple-950/40 rounded-[38px] bg-gradient-to-b from-rose-50/20 to-purple-50/15 dark:from-neutral-950 dark:to-neutral-900/80 shadow-2xl relative overflow-hidden flex flex-col h-[520px]">
          {/* iOS Top Status Bar */}
          <div className="py-3 px-6 bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md border-b border-rose-100/30 dark:border-purple-950/20 flex items-center justify-between select-none">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <p className="text-xs font-semibold tracking-wider text-rose-600 dark:text-pink-300 uppercase">
                Afiii & Habib
              </p>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={handleRestart}
                title="Replay conversation"
                className="p-1 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-neutral-800 transition-all active:rotate-45"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
              <div className="text-[10px] bg-purple-500/10 text-purple-600 dark:text-pink-300 font-bold px-2 py-0.5 rounded-full border border-purple-500/10">
                Forever
              </div>
            </div>
          </div>

          {/* Chat Messages scroll area */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 scrollbar-thin scrollbar-thumb-pink">
            <AnimatePresence initial={false}>
              {displayedMessages.map((msg, index) => {
                const isAfiii = msg.sender === "afiii";
                return (
                  <motion.div
                    key={`${index}-${msg.text}`}
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className={`flex flex-col ${isAfiii ? "items-start" : "items-end"}`}
                  >
                    {/* Speaker name label */}
                    <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 mb-1 px-2 select-none uppercase tracking-widest">
                      {isAfiii ? "Afiii 🌸" : "Habib 👑"}
                    </span>

                    {/* Chat Bubble container */}
                    <div className="relative group max-w-[85%]">
                      <div
                        className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                          isAfiii
                            ? "bg-slate-200/90 dark:bg-neutral-800 text-neutral-800 dark:text-gray-100 rounded-tl-none border border-slate-300/20"
                            : "bg-purple-600 dark:bg-purple-600 text-white rounded-tr-none shadow-md shadow-purple-600/10"
                        }`}
                      >
                        {msg.text}
                      </div>

                      {/* Display the custom heart badge underneath the Habib bubble if set, as depicted in the picture! */}
                      {msg.heartBelow && (
                        <div className="absolute -bottom-2 -left-1 flex items-center justify-center bg-white dark:bg-neutral-900 rounded-full p-1 border border-rose-100 dark:border-purple-950 shadow-sm animate-bounce">
                          <Heart className="w-3 h-3 text-purple-500 fill-current" />
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Simulated Typist Indicator */}
            {isPlaying && currentIndex < activeMessages.length && (
              <div className={`flex flex-col ${activeMessages[currentIndex].sender === "afiii" ? "items-start" : "items-end"}`}>
                <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 mb-1 px-2 select-none uppercase tracking-widest">
                  {activeMessages[currentIndex].sender === "afiii" ? "Afiii is typing..." : "Habib is typing..."}
                </span>
                <div className="px-4 py-3 rounded-2xl bg-neutral-200/30 dark:bg-neutral-800/30 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500/60 dark:bg-pink-400/60 animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500/60 dark:bg-pink-400/60 animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500/60 dark:bg-pink-400/60 animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}
          </div>

          {/* Quick Reaction Tray */}
          <div className="px-4 py-2.5 bg-white/20 dark:bg-neutral-900/20 border-t border-rose-100/30 dark:border-purple-950/20 flex items-center justify-around gap-2 select-none">
            {["❤️", "😂😂", "🥰", "😘", "🌸", "🤲"].map((emoji) => (
              <button
                key={emoji}
                onClick={() => spawnEmoji(emoji)}
                className="text-lg hover:scale-125 transform transition-transform cursor-pointer active:scale-95 duration-100"
              >
                {emoji}
              </button>
            ))}
          </div>

          {/* Floating reaction items render area */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {floatingEmojis.map((emoji) => (
              <motion.div
                key={emoji.id}
                initial={{ opacity: 1, scale: 0.8, y: 350, x: `${emoji.x}%` }}
                animate={{ opacity: [1, 1, 0], y: [-50, -250], rotate: [-10, 15] }}
                transition={{ duration: 2.2, ease: "easeOut" }}
                className="absolute text-2xl z-30 select-none"
              >
                {emoji.symbol}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
