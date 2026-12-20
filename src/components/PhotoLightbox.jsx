import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import useReducedMotion from '../hooks/useReducedMotion';

/**
 * Fullscreen modal lightbox for inspecting Polaroid photos with keyboard & touch-friendly controls.
 */
export function PhotoLightbox({ photos, selectedIndex, onClose, onSelectIndex }) {
  const prefersReducedMotion = useReducedMotion();
  const isOpen = selectedIndex !== null && selectedIndex >= 0 && selectedIndex < photos.length;
  const currentPhoto = isOpen ? photos[selectedIndex] : null;

  const handlePrev = (e) => {
    if (e) e.stopPropagation();
    if (!isOpen) return;
    onSelectIndex((selectedIndex - 1 + photos.length) % photos.length);
  };

  const handleNext = (e) => {
    if (e) e.stopPropagation();
    if (!isOpen) return;
    onSelectIndex((selectedIndex + 1) % photos.length);
  };

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onSelectIndex((selectedIndex - 1 + photos.length) % photos.length);
      if (event.key === 'ArrowRight') onSelectIndex((selectedIndex + 1) % photos.length);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, selectedIndex, photos.length, onClose, onSelectIndex]);

  return (
    <AnimatePresence>
      {isOpen && currentPhoto && (
        <motion.div
          key="photo-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Photo ${selectedIndex + 1} of ${photos.length}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-deep-rose/75 px-4 py-6 backdrop-blur-md"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="absolute right-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-warm-cream/90 text-deep-rose shadow-lg transition hover:scale-105 hover:bg-white sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Previous button (desktop/tablet) */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 z-50 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-warm-cream/90 text-deep-rose shadow-lg transition hover:scale-105 hover:bg-white sm:left-6 sm:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Next button (desktop/tablet) */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 z-50 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-warm-cream/90 text-deep-rose shadow-lg transition hover:scale-105 hover:bg-white sm:right-6 sm:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Polaroid Lightbox Frame */}
          <motion.div
            key={currentPhoto.id}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.92, y: 14 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl border border-white/70 bg-[#FFFDF9] p-4 pb-6 shadow-2xl sm:p-5"
          >
            <div className="relative max-h-[65vh] w-full overflow-hidden rounded-xl bg-soft-pink">
              <img
                src={currentPhoto.src}
                alt={currentPhoto.alt}
                className="mx-auto max-h-[65vh] w-full object-contain"
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 px-1">
              <div>
                <p className="font-script text-2xl leading-snug text-deep-rose">
                  {currentPhoto.caption}
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-deep-rose/60">
                  {currentPhoto.sticker} {currentPhoto.tag} • {selectedIndex + 1} / {photos.length}
                </p>
              </div>

              {/* Mobile Prev/Next controls */}
              <div className="flex items-center gap-2 sm:hidden">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous photo"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-blush-pink bg-soft-pink text-deep-rose"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next photo"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-blush-pink bg-soft-pink text-deep-rose"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default PhotoLightbox;
