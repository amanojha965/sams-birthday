import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Flower2, Heart, Sparkles } from 'lucide-react';
import { POETRY_CONTENT } from '../data/birthdayContent';
import useReducedMotion from '../hooks/useReducedMotion';

const ACCENT_STYLES = {
  rose: {
    cardBg: 'from-warm-cream via-soft-pink/90 to-blush-pink/55',
    border: 'border-blush-pink/80',
    pill: 'bg-blush-pink/60 text-deep-rose',
    glow: 'rgba(248, 200, 220, 0.55)',
  },
  lavender: {
    cardBg: 'from-warm-cream via-[#F7F2FF] to-pastel-lavender/55',
    border: 'border-pastel-lavender/90',
    pill: 'bg-pastel-lavender/65 text-deep-rose',
    glow: 'rgba(220, 203, 250, 0.55)',
  },
  gold: {
    cardBg: 'from-warm-cream via-[#FFF8EB] to-champagne-gold/35',
    border: 'border-champagne-gold/80',
    pill: 'bg-champagne-gold/50 text-deep-rose',
    glow: 'rgba(246, 216, 140, 0.5)',
  },
};

/**
 * Three subtle, playful poetry cards with pastel gradients, animated florals,
 * and floating heart accents.
 */
export function PoetryCards() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="poetry"
      className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      {/* Section Header */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mb-14 max-w-xl text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-pastel-lavender bg-warm-cream/90 px-4 py-1 text-xs font-medium uppercase tracking-widest text-deep-rose/75 shadow-sm">
          <Flower2 className="h-3.5 w-3.5 text-dusty-rose" />
          {POETRY_CONTENT.eyebrow}
        </span>

        <h2 className="mt-4 font-display text-3xl font-semibold text-deep-rose sm:text-5xl">
          {POETRY_CONTENT.heading}
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-deep-rose/75 sm:text-base">
          {POETRY_CONTENT.subheading}
        </p>
      </motion.div>

      {/* Poetry Cards Grid */}
      <div className="grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-8">
        {POETRY_CONTENT.poems.map((poem, index) => {
          const style = ACCENT_STYLES[poem.accent] || ACCENT_STYLES.rose;
          const isActive = activeIndex === index;

          return (
            <motion.article
              key={poem.id}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 28, scale: 0.96 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.75,
                delay: index * 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: -8,
                      scale: 1.02,
                      transition: { type: 'spring', stiffness: 300, damping: 22 },
                    }
              }
              onClick={() => setActiveIndex(index)}
              onMouseEnter={() => setActiveIndex(index)}
              className={`group relative cursor-pointer overflow-hidden rounded-[1.85rem] border bg-gradient-to-br p-7 shadow-dreamy transition-all duration-300 sm:p-8 ${style.cardBg} ${style.border} ${
                isActive ? 'ring-2 ring-champagne-gold/70 ring-offset-2 ring-offset-soft-pink' : ''
              }`}
              style={
                isActive
                  ? { boxShadow: `0 22px 46px -14px ${style.glow}, 0 8px 20px rgba(112,44,72,0.12)` }
                  : undefined
              }
            >
              {/* Animated sparkle & floral ornament */}
              <div className="mb-5 flex items-center justify-between">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-wide ${style.pill}`}
                >
                  <span>{poem.badge}</span>
                  <span>{poem.label}</span>
                </span>

                <motion.span
                  aria-hidden="true"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          rotate: isActive ? [0, 12, -10, 0] : [0, 5, -5, 0],
                          scale: isActive ? [1, 1.15, 1] : 1,
                        }
                  }
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="text-dusty-rose/80"
                >
                  <Sparkles className="h-4 w-4 text-amber-500/80" />
                </motion.span>
              </div>

              {/* Poem Stanza */}
              <blockquote className="relative z-10 space-y-2.5 font-display text-[1.06rem] italic leading-relaxed text-deep-rose sm:text-[1.12rem]">
                {poem.lines.map((line, lineIdx) => (
                  <p key={lineIdx}>{line}</p>
                ))}
              </blockquote>

              {/* Subtle bottom floating heart ornament */}
              <div className="mt-7 flex items-center justify-between border-t border-deep-rose/10 pt-4">
                <span className="font-script text-xl text-deep-rose/75">
                  for Sam
                </span>
                <motion.div
                  animate={
                    prefersReducedMotion || !isActive
                      ? undefined
                      : { y: [0, -4, 0], scale: [1, 1.15, 1] }
                  }
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Heart
                    className={`h-4 w-4 transition-colors duration-300 ${
                      isActive
                        ? 'fill-dusty-rose text-deep-rose'
                        : 'text-dusty-rose/60 group-hover:fill-dusty-rose/70'
                    }`}
                  />
                </motion.div>
              </div>

              {/* Soft ambient petal corner */}
              <div
                aria-hidden="true"
                className="pointer-events-none -bottom-6 -right-6 absolute h-24 w-24 rounded-full bg-white/35 blur-xl"
              />
            </motion.article>
          );
        })}
      </div>

      {/* Interactive card dot indicator */}
      <div className="mt-7 flex justify-center gap-2" aria-label="Poetry card highlight selector">
        {POETRY_CONTENT.poems.map((poem, index) => (
          <button
            key={poem.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Highlight ${poem.label}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              activeIndex === index
                ? 'w-7 bg-deep-rose'
                : 'w-2 bg-dusty-rose/50 hover:bg-dusty-rose'
            }`}
          />
        ))}
      </div>
    </section>
  );
}

export default PoetryCards;
