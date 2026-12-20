import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FastForward, Feather, RotateCcw } from 'lucide-react';
import { LETTER_CONTENT } from '../data/birthdayContent';
import useReducedMotion from '../hooks/useReducedMotion';

/**
 * Handwritten keepsake letter on textured warm cream paper with floating petals
 * and an interactive word-by-word reveal that can be skipped anytime.
 */
export function PersonalLetter() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.18 });

  // Flatten paragraphs into word tokens for smooth progressive reveal
  const { paragraphTokens, totalWords } = useMemo(() => {
    let runningOffset = 0;
    const tokens = LETTER_CONTENT.paragraphs.map((text) => {
      const words = text.split(' ');
      const item = {
        text,
        words,
        startIndex: runningOffset,
        endIndex: runningOffset + words.length,
      };
      runningOffset += words.length;
      return item;
    });
    return { paragraphTokens: tokens, totalWords: runningOffset };
  }, []);

  const [revealedCount, setRevealedCount] = useState(prefersReducedMotion ? totalWords : 0);
  const [isSkipped, setIsSkipped] = useState(prefersReducedMotion);

  const isComplete = revealedCount >= totalWords || isSkipped;

  useEffect(() => {
    if (prefersReducedMotion) {
      setRevealedCount(totalWords);
      setIsSkipped(true);
      return undefined;
    }
    if (!isInView || isSkipped || revealedCount >= totalWords) return undefined;

    const timer = window.setInterval(() => {
      setRevealedCount((prev) => {
        if (prev + 1 >= totalWords) {
          window.clearInterval(timer);
          return totalWords;
        }
        return prev + 1;
      });
    }, 52);

    return () => window.clearInterval(timer);
  }, [isInView, isSkipped, revealedCount, totalWords, prefersReducedMotion]);

  const handleSkip = () => {
    setIsSkipped(true);
    setRevealedCount(totalWords);
  };

  const handleReplay = () => {
    if (prefersReducedMotion) return;
    setIsSkipped(false);
    setRevealedCount(0);
  };

  return (
    <section
      id="letter"
      ref={containerRef}
      className="relative mx-auto max-w-4xl px-5 py-20 sm:px-8 sm:py-28"
    >
      {/* Section Header */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mb-12 max-w-xl text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-blush-pink bg-warm-cream/90 px-4 py-1 text-xs font-medium uppercase tracking-widest text-deep-rose/75 shadow-sm">
          <Feather className="h-3.5 w-3.5 text-dusty-rose" />
          {LETTER_CONTENT.eyebrow}
        </span>

        <h2 className="mt-4 font-display text-3xl font-semibold text-deep-rose sm:text-5xl">
          {LETTER_CONTENT.heading}
        </h2>
      </motion.div>

      {/* Stationery Card */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 26, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="paper-grain relative overflow-hidden rounded-[2rem] border border-champagne-gold/55 bg-warm-cream p-6 shadow-dreamy sm:p-12"
        style={{
          boxShadow:
            '0 0 40px rgba(246, 216, 140, 0.28), 0 22px 55px -16px rgba(112, 44, 72, 0.18)',
        }}
      >
        {/* Glowing warm edge border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-blush-pink/55"
        />

        {/* Floating petals inside stationery frame */}
        {!prefersReducedMotion && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {[
              { left: '8%', delay: '0s', duration: '10s' },
              { left: '28%', delay: '2.4s', duration: '11.5s' },
              { left: '72%', delay: '1.1s', duration: '9.5s' },
              { left: '89%', delay: '3.6s', duration: '12s' },
            ].map((petal, idx) => (
              <svg
                key={idx}
                viewBox="0 0 24 24"
                style={{
                  left: petal.left,
                  top: '-10px',
                  '--petal-delay': petal.delay,
                  '--petal-duration': petal.duration,
                }}
                className="animate-petal absolute h-5 w-5 text-blush-pink/75"
              >
                <path
                  fill="currentColor"
                  d="M12 2C9 6 5 10 5 15a7 7 0 0 0 14 0c0-5-4-9-7-13z"
                />
              </svg>
            ))}
          </div>
        )}

        {/* Top controls bar */}
        <div className="relative z-10 mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-blush-pink/40 pb-4">
          <span className="font-script text-xl text-deep-rose/80">
            For Sam ✨
          </span>

          {!isComplete ? (
            <button
              type="button"
              onClick={handleSkip}
              className="inline-flex items-center gap-1.5 rounded-full border border-dusty-rose/60 bg-soft-pink/90 px-3.5 py-1.5 text-xs font-medium text-deep-rose transition hover:bg-blush-pink/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-deep-rose"
            >
              <span>Skip animation</span>
              <FastForward className="h-3.5 w-3.5" />
            </button>
          ) : (
            !prefersReducedMotion && (
              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex items-center gap-1.5 rounded-full border border-blush-pink bg-soft-pink/75 px-3.5 py-1.5 text-xs font-medium text-deep-rose/80 transition hover:bg-blush-pink/50 hover:text-deep-rose focus:outline-none focus-visible:ring-2 focus-visible:ring-deep-rose"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Replay writing</span>
              </button>
            )
          )}
        </div>

        {/* Letter Body */}
        <div className="letter-lines relative z-10 min-h-[140px] space-y-5 py-1 text-[15px] leading-[34px] text-deep-rose/90 sm:text-base sm:leading-[34px]">
          {paragraphTokens.map((para, pIndex) => {
            if (!isSkipped && revealedCount <= para.startIndex) {
              return null;
            }

            const visibleWordsCount = isSkipped
              ? para.words.length
              : Math.max(0, Math.min(para.words.length, revealedCount - para.startIndex));

            const visibleText = para.words.slice(0, visibleWordsCount).join(' ');
            const showCursor =
              !isComplete &&
              revealedCount >= para.startIndex &&
              revealedCount < para.endIndex;

            return (
              <p
                key={pIndex}
                className={
                  pIndex === 0
                    ? 'font-script text-2xl font-semibold text-deep-rose sm:text-3xl'
                    : pIndex === paragraphTokens.length - 1
                    ? 'font-medium text-deep-rose'
                    : ''
                }
              >
                {visibleText}
                {showCursor && (
                  <span
                    aria-hidden="true"
                    className="ml-1 inline-block h-4 w-[2px] animate-pulse bg-deep-rose/70 align-middle"
                  />
                )}
              </p>
            );
          })}
        </div>

        {/* Handwritten Signature */}
        <motion.div
          initial={false}
          animate={{
            opacity: isComplete ? 1 : 0,
            y: isComplete ? 0 : 10,
          }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mt-8 border-t border-blush-pink/40 pt-6 text-right"
        >
          <p className="text-sm italic text-deep-rose/75">
            {LETTER_CONTENT.signatureLead}
          </p>
          <p className="mt-1 font-script text-3xl font-semibold text-deep-rose sm:text-4xl">
            {LETTER_CONTENT.signatureName}
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default PersonalLetter;
