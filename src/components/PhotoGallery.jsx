import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Heart } from 'lucide-react';
import { GALLERY_CONTENT } from '../data/birthdayContent';
import useReducedMotion from '../hooks/useReducedMotion';

/**
 * Vintage Polaroid gallery displaying Sam's photos with unique rotations,
 * washi-tape accents, handwritten captions, and lightbox inspection.
 */
export function PhotoGallery({ onSelectPhoto }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="gallery"
      className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      {/* Ambient floating tiny hearts in gallery background */}
      {!prefersReducedMotion && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {[12, 34, 62, 85].map((leftPct, i) => (
            <motion.div
              key={leftPct}
              style={{ left: `${leftPct}%`, top: `${18 + i * 19}%` }}
              animate={{ y: [-8, 10, -8], opacity: [0.22, 0.52, 0.22] }}
              transition={{
                duration: 5 + i * 0.9,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.6,
              }}
              className="absolute text-dusty-rose/45"
            >
              <Heart className="h-4 w-4 fill-current" />
            </motion.div>
          ))}
        </div>
      )}

      {/* Section Header */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mb-14 max-w-xl text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-blush-pink bg-warm-cream/90 px-4 py-1 text-xs font-medium uppercase tracking-widest text-deep-rose/75 shadow-sm">
          <Camera className="h-3.5 w-3.5 text-dusty-rose" />
          {GALLERY_CONTENT.eyebrow}
        </span>

        <h2 className="mt-4 font-display text-3xl font-semibold text-deep-rose sm:text-5xl">
          {GALLERY_CONTENT.heading}
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-deep-rose/75 sm:text-base">
          {GALLERY_CONTENT.subheading}
        </p>
      </motion.div>

      {/* Polaroid Grid */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
        {GALLERY_CONTENT.photos.map((photo, index) => {
          const entryRotate = prefersReducedMotion
            ? 0
            : photo.rotation + (index % 2 === 0 ? -4 : 4);
          const restingRotate = prefersReducedMotion ? 0 : photo.rotation;

          return (
            <motion.article
              key={photo.id}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 34, scale: 0.92, rotate: entryRotate }
              }
              whileInView={{
                opacity: 1,
                y: 0,
                scale: 1,
                rotate: restingRotate,
              }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: 0.75,
                delay: (index % 3) * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : {
                      rotate: 0,
                      scale: 1.03,
                      y: -8,
                      transition: { type: 'spring', stiffness: 320, damping: 22 },
                    }
              }
              className="group relative mx-auto w-full max-w-[330px]"
            >
              {/* Washi tape accent at top of Polaroid */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -top-3 left-1/2 z-20 h-6 w-24 -translate-x-1/2 rounded-sm border border-white/40 opacity-85 shadow-sm backdrop-blur-sm ${
                  index % 3 === 0
                    ? 'rotate-[-2deg] bg-blush-pink/70'
                    : index % 3 === 1
                    ? 'rotate-[2.5deg] bg-pastel-lavender/75'
                    : 'rotate-[-1.5deg] bg-champagne-gold/65'
                }`}
              />

              <button
                type="button"
                onClick={() => onSelectPhoto(index)}
                aria-label={`View photo: ${photo.caption}`}
                className="relative block w-full rounded-xl border border-blush-pink/55 bg-[#FFFDF9] p-3.5 pb-6 text-left shadow-polaroid transition-shadow duration-300 group-hover:shadow-dreamy focus:outline-none focus-visible:ring-2 focus-visible:ring-deep-rose focus-visible:ring-offset-4"
              >
                {/* Warm Polaroid inner glow */}
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-soft-pink">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    style={{
                      objectPosition: photo.objectPosition || '50% 45%',
                    }}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                  />

                  {/* Soft warm vignette */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep-rose/15 via-transparent to-champagne-gold/10"
                  />

                  {/* Decorative sticker corner */}
                  <span
                    aria-hidden="true"
                    className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border border-white/75 bg-warm-cream/85 px-2.5 py-1 text-[11px] font-medium text-deep-rose shadow-sm backdrop-blur-md"
                  >
                    <span>{photo.sticker}</span>
                    <span>{photo.tag}</span>
                  </span>
                </div>

                {/* Handwritten Polaroid caption */}
                <div className="mt-4 flex items-start justify-between gap-2 px-1">
                  <p className="font-script text-[1.4rem] leading-snug text-deep-rose sm:text-[1.5rem]">
                    {photo.caption}
                  </p>
                  <Heart className="mt-1.5 h-4 w-4 shrink-0 text-dusty-rose/70 transition-colors group-hover:fill-dusty-rose group-hover:text-deep-rose" />
                </div>
              </button>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

export default PhotoGallery;
