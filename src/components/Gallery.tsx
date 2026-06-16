/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, MouseEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ZoomIn, ZoomOut, Image as ImageIcon, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import { galleryPhotos } from "../data";

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [zoomScale, setZoomScale] = useState<number>(1);

  // Extract unique categories for tab filter
  const categories = ["All", "Us", "Moments", "Cozy", "Dreams"];

  const filteredPhotos = activeCategory === "All"
    ? galleryPhotos
    : galleryPhotos.filter(photo => photo.category === activeCategory);

  const handleOpenLightbox = (photoId: string) => {
    const originalIndex = galleryPhotos.findIndex(p => p.id === photoId);
    setSelectedPhotoIndex(originalIndex !== -1 ? originalIndex : null);
    setZoomScale(1);
  };

  const handleCloseLightbox = () => {
    setSelectedPhotoIndex(null);
    setZoomScale(1);
  };

  const handlePrev = (e: MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIndex === null) return;
    const nextIndex = selectedPhotoIndex === 0 ? galleryPhotos.length - 1 : selectedPhotoIndex - 1;
    setSelectedPhotoIndex(nextIndex);
    setZoomScale(1);
  };

  const handleNext = (e: MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIndex === null) return;
    const nextIndex = selectedPhotoIndex === galleryPhotos.length - 1 ? 0 : selectedPhotoIndex + 1;
    setSelectedPhotoIndex(nextIndex);
    setZoomScale(1);
  };

  const handleZoomIn = (e: MouseEvent) => {
    e.stopPropagation();
    setZoomScale(prev => Math.min(prev + 0.25, 2.5));
  };

  const handleZoomOut = (e: MouseEvent) => {
    e.stopPropagation();
    setZoomScale(prev => Math.max(prev - 0.25, 0.75));
  };

  return (
    <section id="gallery-section" className="relative py-20 px-4 md:px-8 z-20">
      <div className="max-w-6xl mx-auto">
        
        {/* Gallery Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-rose-500 bg-rose-500/10 px-4.5 py-1.5 rounded-full border border-rose-400/20">
            Memory Vault
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-neutral-900 dark:text-white mt-4 tracking-tight">
            Our Memories Gallery
          </h2>
          <p className="text-sm sm:text-base text-gray-500 dark:text-neutral-300 max-w-lg mx-auto mt-2 leading-relaxed">
            Beautiful snippets of our together life. Hover on photos to read their dates. More moments can be easily appended in future!
          </p>
          <div className="w-16 h-1.5 bg-gradient-to-r from-rose-500 to-purple-600 rounded-full mx-auto mt-4" />
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold tracking-wide transition-all shadow-sm border ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-rose-500 to-purple-600 border-rose-400 text-white shadow-rose-200 dark:shadow-none"
                  : "bg-white/80 dark:bg-neutral-900/60 border-neutral-100 dark:border-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-rose-50/50 dark:hover:bg-neutral-800"
              }`}
            >
              {cat === "All" ? "💖 Show All" : cat}
            </button>
          ))}
        </div>

        {/* Masonry/Flexible Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo) => (
              <motion.div
                key={photo.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="group relative rounded-3xl overflow-hidden border border-rose-100/40 dark:border-neutral-800 shadow-lg cursor-pointer aspect-4/3 sm:aspect-square md:aspect-3/4 backdrop-blur-md bg-white/5 dark:bg-black/5"
                onClick={() => handleOpenLightbox(photo.id)}
              >
                {/* Main image */}
                <img
                  src={photo.url}
                  alt={photo.caption}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 select-none"
                  referrerPolicy="no-referrer"
                />

                {/* Cover backdrop filter */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                {/* Floating caption detail overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white flex flex-col justify-end translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <span className="text-[10px] uppercase tracking-widest font-extrabold text-pink-400 bg-pink-500/10 border border-pink-400/20 px-2 py-0.5 rounded-full backdrop-blur-md">
                      {photo.category}
                    </span>
                    {photo.date && (
                      <span className="text-[10px] text-gray-300 font-semibold tracking-wide">
                        • {photo.date}
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-white tracking-tight line-clamp-2 leading-tight">
                    {photo.caption}
                  </h3>
                  <div className="mt-2.5 flex items-center gap-1 text-[11px] font-bold text-pink-300/80 transform opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>Click to expand</span>
                  </div>
                </div>

                {/* Light reflection glass effect */}
                <span className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Informative Instructions for Future Additions */}
        <div className="mt-12 p-6 rounded-3xl bg-rose-50/50 dark:bg-purple-950/20 border border-rose-100/50 dark:border-purple-900/30 text-center max-w-2xl mx-auto backdrop-blur-md">
          <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-rose-500 dark:text-pink-300 mb-2">
            <ImageIcon className="w-4.5 h-4.5" />
            <span>Adding Your Own Pictures Later</span>
          </div>
          <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed font-medium">
            Habib, you can easily add more personal photos by following instructions in <code className="font-mono bg-white dark:bg-black/30 dark:text-pink-400 px-1.5 py-0.5 rounded text-rose-500 text-[11px] border border-rose-100 dark:border-purple-950">/src/data.ts</code>. Simply drop your image file inside the project, import it, and insert a new object in the <code className="font-mono text-purple-600 dark:text-pink-300">galleryPhotos</code> array!
          </p>
        </div>

      </div>

      {/* LIGHTBOX MODAL OVERLAY */}
      <AnimatePresence>
        {selectedPhotoIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 bg-neutral-950/95 backdrop-blur-md"
            onClick={handleCloseLightbox}
          >
            {/* Top Bar controls */}
            <div className="fixed top-4 left-4 right-4 flex items-center justify-between z-50 text-white">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400">
                Memory {selectedPhotoIndex + 1} of {galleryPhotos.length}
              </span>
              
              {/* Controls Group */}
              <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                <button
                  onClick={handleZoomIn}
                  className="p-2 bg-neutral-800/80 hover:bg-neutral-700/80 rounded-full transition-colors text-white cursor-pointer hover:scale-105"
                  title="Zoom In"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  onClick={handleZoomOut}
                  className="p-2 bg-neutral-800/80 hover:bg-neutral-700/80 rounded-full transition-colors text-white cursor-pointer hover:scale-105"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  onClick={handleCloseLightbox}
                  className="p-2 bg-rose-500 hover:bg-rose-600 rounded-full transition-colors text-white cursor-pointer shadow-md hover:scale-105"
                  title="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Main Interactive Stage */}
            <div className="relative w-full max-w-4xl max-h-[70vh] flex items-center justify-center select-none overflow-hidden my-4">
              
              {/* Prev Button */}
              <button
                onClick={handlePrev}
                className="absolute left-2 md:-left-16 p-3 bg-neutral-800/50 hover:bg-rose-500 backdrop-blur-md rounded-full text-white transition-all z-10 hover:scale-110 cursor-pointer border border-white/10"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Lightbox Image Holder */}
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: zoomScale }}
                transition={{ type: "spring", damping: 25, stiffness: 180 }}
                className="transition-transform"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={galleryPhotos[selectedPhotoIndex].url}
                  alt={galleryPhotos[selectedPhotoIndex].caption}
                  className="max-h-[65vh] max-w-[85vw] md:max-w-[70vw] object-contain rounded-2xl shadow-2xl border-2 border-white/10 pointer-events-none"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* Next Button */}
              <button
                onClick={handleNext}
                className="absolute right-2 md:-right-16 p-3 bg-neutral-800/50 hover:bg-rose-500 backdrop-blur-md rounded-full text-white transition-all z-10 hover:scale-110 cursor-pointer border border-white/10"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

            </div>

            {/* Caption in bottom overlay */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-center text-white max-w-xl mx-auto px-4 z-40"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-bold rounded-full mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{galleryPhotos[selectedPhotoIndex].category} • {galleryPhotos[selectedPhotoIndex].date}</span>
              </div>
              <p className="text-base sm:text-lg font-bold tracking-tight text-neutral-100 leading-snug">
                {galleryPhotos[selectedPhotoIndex].caption}
              </p>
              <p className="text-xs text-neutral-400 mt-2 font-medium">
                Pinch inside image to zoom manually or use buttons in the top-right corner.
              </p>
            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
