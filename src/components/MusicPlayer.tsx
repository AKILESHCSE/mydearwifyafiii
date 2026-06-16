/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect, ChangeEvent, FormEvent } from "react";
import { motion } from "motion/react";
import { Play, Pause, Music, Volume2, Sparkles, VolumeX, Heart, SkipForward, SkipBack, Search, Plus } from "lucide-react";

interface Song {
  id: string;
  title: string;
  subtitle: string;
  composer: string;
  url: string;
}

const playlist: Song[] = [
  {
    id: "s1",
    title: "Munbe Vaa ♥ (Romantic Acoustic)",
    subtitle: "Sillunu Oru Kaadhal | Dedicated to Afiii",
    composer: "A. R. Rahman",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    id: "s2",
    title: "Nenjukkul Peidhidum 🎸 (Cozy Sunset)",
    subtitle: "Vaaranam Aayiram | Safe Haven Theme",
    composer: "Harris Jayaraj",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    id: "s3",
    title: "Kannazhaga 🎻 (Deep Violin Melodic)",
    subtitle: "Movie: 3 | Infinite Love Vibes",
    composer: "Anirudh Ravichander",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  },
  {
    id: "s4",
    title: "Kaadhal Rojave 🌹 (Symphonic Cover)",
    subtitle: "Roja | Our Hearts Beat as One",
    composer: "A. R. Rahman",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
  }
];

export default function MusicPlayer() {
  const [songList, setSongList] = useState<Song[]>(playlist);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentProgress, setCurrentProgress] = useState(0);
  const [trackDuration, setTrackDuration] = useState(0);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [customTitle, setCustomTitle] = useState("");
  const [customUrl, setCustomUrl] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);

  const currentSong = songList[currentSongIndex];
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Sync state and rebuild Audio node on index / url switch
  useEffect(() => {
    // Stop any previous playing stream
    if (audioRef.current) {
      audioRef.current.pause();
    }

    const audio = new Audio(currentSong.url);
    audio.volume = isMuted ? 0 : volume;
    audioRef.current = audio;

    const handleTimeUpdate = () => {
      setCurrentProgress(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      setTrackDuration(audio.duration);
    };

    const handleEnded = () => {
      handleNextTrack();
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("ended", handleEnded);

    if (isPlaying) {
      audio.play().catch((err) => {
        console.warn("Autoplay was hindered or pending gesture:", err);
        setIsPlaying(false);
      });
    }

    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [currentSongIndex, currentSong.url]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.error("Audio playback failure:", err);
      });
    }
  };

  const handleNextTrack = () => {
    setCurrentSongIndex((prev) => (prev + 1) % songList.length);
    setCurrentProgress(0);
  };

  const handlePrevTrack = () => {
    setCurrentSongIndex((prev) => (prev - 1 + songList.length) % songList.length);
    setCurrentProgress(0);
  };

  const handleVolumeChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : val;
    }
    if (val > 0) setIsMuted(false);
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    if (isMuted) {
      audioRef.current.volume = volume;
      setIsMuted(false);
    } else {
      audioRef.current.volume = 0;
      setIsMuted(true);
    }
  };

  const handleProgressChange = (e: ChangeEvent<HTMLInputElement>) => {
    const skipTo = parseFloat(e.target.value);
    setCurrentProgress(skipTo);
    if (audioRef.current) {
      audioRef.current.currentTime = skipTo;
    }
  };

  const handleAddCustomSong = (e: FormEvent) => {
    e.preventDefault();
    if (!customTitle || !customUrl) return;

    const newSong: Song = {
      id: `custom_${Date.now()}`,
      title: `${customTitle} ♥ (Custom Track)`,
      subtitle: "Personal Upload by Habib & Afiii",
      composer: "Custom Romance",
      url: customUrl,
    };

    setSongList((prev) => [...prev, newSong]);
    setCurrentSongIndex(songList.length); // Play immediately
    setIsPlaying(true);
    setCustomTitle("");
    setCustomUrl("");
    setShowAddForm(false);
  };

  const formatTime = (timeInSeconds: number) => {
    if (isNaN(timeInSeconds)) return "0:00";
    const mins = Math.floor(timeInSeconds / 60);
    const secs = Math.floor(timeInSeconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <section id="music-player-section" className="relative py-20 px-4 md:px-8 z-20">
      
      {/* Glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-rose-500/5 dark:bg-pink-600/10 blur-3xl pointer-events-none" />

      <div className="max-w-md mx-auto bg-gradient-to-tr from-rose-50/70 via-purple-50/70 to-pink-50/70 dark:from-neutral-900/80 dark:to-neutral-900/80 backdrop-blur-xl border border-rose-100 dark:border-purple-950/40 p-6 sm:p-8 rounded-[36px] shadow-2xl relative overflow-hidden z-20">
        
        {/* Animated music note floats */}
        <div className="absolute top-4 right-4 text-purple-500/20 dark:text-pink-400/25 select-none animate-[bounce_3s_infinite_alternate]">
          <Music className="w-8 h-8" />
        </div>

        {/* Section Title */}
        <div className="flex items-center justify-center gap-1.5 mb-5 select-none">
          <Sparkles className="w-4 h-4 text-rose-500 animate-pulse" />
          <span className="text-xs font-extrabold uppercase tracking-widest bg-rose-500/10 text-rose-600 dark:text-pink-300 px-3.5 py-1 rounded-full border border-rose-500/20">
            Tamil romantic Jukebox
          </span>
          <Sparkles className="w-4 h-4 text-purple-500" />
        </div>

        {/* Circular Vinyl design */}
        <div className="relative w-36 h-36 mx-auto mb-6 flex items-center justify-center">
          <div className={`absolute inset-0 rounded-full bg-gradient-to-tr from-rose-400 via-pink-500 to-purple-600 p-0.5 shadow-xl transition-transform duration-[8000ms] ease-linear ${
            isPlaying ? "animate-[spin_10s_linear_infinite]" : ""
          }`} />
          <div className="absolute inset-1.5 rounded-full bg-white dark:bg-neutral-900" />
          
          <div className={`absolute inset-4 rounded-full bg-neutral-950 flex items-center justify-center select-none transition-transform duration-[8000ms] ease-linear ${
            isPlaying ? "animate-[spin_10s_linear_infinite]" : ""
          }`}>
            <div className="w-10 h-10 rounded-full bg-rose-500 flex items-center justify-center text-white border-4 border-neutral-950 shadow-inner">
              <Heart className={`w-4.5 h-4.5 fill-current ${isPlaying ? "animate-pulse" : ""}`} />
            </div>

            <div className="absolute inset-1 border border-neutral-800/40 rounded-full" />
            <div className="absolute inset-2 border border-neutral-800/30 rounded-full" />
          </div>
        </div>

        {/* Track details labels */}
        <div className="space-y-1 mb-6">
          <h3 className="text-base sm:text-lg font-black tracking-tight text-neutral-800 dark:text-neutral-100 line-clamp-1">
            {currentSong.title}
          </h3>
          <p className="text-xs text-rose-600 dark:text-pink-300 font-bold">
            Composer: {currentSong.composer}
          </p>
          <p className="text-[10px] text-neutral-500 dark:text-gray-400 font-medium tracking-wide">
            {currentSong.subtitle}
          </p>
        </div>

        {/* Equalizer Wave bar effect */}
        <div className="flex justify-center items-end gap-1 h-8 mb-6 overflow-hidden select-none">
          {[...Array(12).keys()].map((index) => {
            const heights = [10, 24, 14, 28, 8, 22, 18, 32, 12, 26, 16, 20];
            const delays = [0.1, 0.3, 0.2, 0.4, 0.6, 0.5, 0.7, 0.3, 0.2, 0.1, 0.5, 0.4];

            return (
              <motion.span
                key={index}
                animate={isPlaying ? {
                  height: [8, heights[index], 8],
                } : {
                  height: [5, 5, 5]
                }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: delays[index],
                }}
                className="w-1 rounded-full bg-gradient-to-t from-rose-500 to-purple-600 dark:from-rose-400 dark:to-pink-400 block"
                style={{ height: "5px" }}
              />
            );
          })}
        </div>

        {/* Controls block */}
        <div className="space-y-4">
          <div className="space-y-1.5 p-1 rounded-xl">
            <input
              type="range"
              min="0"
              max={trackDuration || 100}
              value={currentProgress}
              onChange={handleProgressChange}
              className="w-full h-1 bg-rose-200 dark:bg-purple-950 rounded-lg appearance-none cursor-pointer accent-rose-500 outline-none"
            />
            
            <div className="flex items-center justify-between text-[11px] font-mono font-medium text-gray-500 dark:text-gray-400 px-1 select-none">
              <span>{formatTime(currentProgress)}</span>
              <span>{formatTime(trackDuration)}</span>
            </div>
          </div>

          <div className="flex items-center justify-between px-2 gap-2">
            
            <button
              onClick={toggleMute}
              className="p-2 rounded-full text-neutral-600 dark:text-gray-300 hover:bg-rose-50 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              {isMuted ? <VolumeX className="w-4.5 h-4.5" /> : <Volume2 className="w-4.5 h-4.5" />}
            </button>

            <div className="flex items-center gap-3">
              <button
                onClick={handlePrevTrack}
                className="p-2 rounded-full text-neutral-600 dark:text-gray-300 hover:bg-rose-50 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                <SkipBack className="w-5 h-5" />
              </button>

              <button
                onClick={togglePlay}
                className="w-14 h-14 bg-gradient-to-tr from-rose-500 via-pink-600 to-purple-600 text-white rounded-full flex items-center justify-center p-2.5 shadow-lg active:scale-95 hover:scale-105 transition-all duration-200 cursor-pointer text-center"
              >
                {isPlaying ? (
                  <Pause className="w-6 h-6 text-white fill-current" />
                ) : (
                  <Play className="w-6 h-6 text-white ml-0.5 fill-current" />
                )}
              </button>

              <button
                onClick={handleNextTrack}
                className="p-2 rounded-full text-neutral-600 dark:text-gray-300 hover:bg-rose-50 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                <SkipForward className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-1 w-16">
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={handleVolumeChange}
                className="w-full h-1 bg-rose-200 dark:bg-purple-950 rounded-lg appearance-none cursor-pointer accent-rose-500 outline-none"
              />
            </div>

          </div>

          {/* Collapsible Custom MP3 Adder */}
          <div className="pt-2 border-t border-rose-100/40 dark:border-purple-950/25">
            {!showAddForm ? (
              <button
                onClick={() => setShowAddForm(true)}
                className="text-[10px] text-purple-600 dark:text-pink-300 font-bold hover:underline flex items-center gap-1 mx-auto cursor-pointer"
              >
                <Plus className="w-3 h-3" />
                <span>Play Your Own Song (Paste MP3 URL)</span>
              </button>
            ) : (
              <form onSubmit={handleAddCustomSong} className="space-y-2 text-left p-3 rounded-2xl bg-white/50 dark:bg-black/20 border border-rose-100/35">
                <div className="text-[10px] font-bold text-gray-500 uppercase">Track Title</div>
                <input
                  type="text"
                  required
                  placeholder="e.g., Inkem Inkem / Special Song"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  className="w-full text-xs p-2 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 focus:outline-none focus:ring-1 focus:ring-pink-500 text-neutral-800 dark:text-white"
                />
                
                <div className="text-[10px] font-bold text-gray-500 uppercase">Direct MP3 Link</div>
                <input
                  type="url"
                  required
                  placeholder="https://example.com/song.mp3"
                  value={customUrl}
                  onChange={(e) => setCustomUrl(e.target.value)}
                  className="w-full text-xs p-2 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 focus:outline-none focus:ring-1 focus:ring-pink-500 text-neutral-800 dark:text-white"
                />

                <div className="flex gap-2 justify-end pt-1">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="px-3 py-1 rounded bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-850 dark:hover:bg-neutral-800 text-[10px] font-bold text-gray-500 dark:text-gray-300 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-3 py-1 bg-gradient-to-r from-rose-500 to-purple-600 text-white text-[10px] font-bold rounded shadow cursor-pointer active:scale-95"
                  >
                    Add & Play
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
