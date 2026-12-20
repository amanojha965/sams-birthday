import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Confetti from 'react-confetti';
import { ArrowDown, Heart, Sparkles } from 'lucide-react';
import { REVEAL_CONTENT } from '../data/birthdayContent';
import useReducedMotion from '../hooks/useReducedMotion';

/**
 * Grand cinematic birthday reveal hero with animated cake illustration,
 * golden confetti cascade, and blur-to-focus staggered typography.
 */
export function BirthdayReveal({ onContinue }) {
  const prefersReducedMotion = useReducedMotion();
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 390,
    height: typeof window !== 'undefined' ? window.innerHeight : 844,
  });
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const onResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', onResize);

    // Let golden confetti fall gently for the reveal, then fade out gracefully
    const timer = window.setTimeout(() => {
      setShowConfetti(false);
    }, 6500);

    return () => {
      window.removeEventListener('resize', onResize);
      window.clearTimeout(timer);
    };
  }, []);

  const revealTextVariants = {
    hidden: prefersReducedMotion
      ? { opacity: 0 }
      : { opacity: 0, y: 20, filter: 'blur(10px)' },
    visible: (delay = 0) => ({
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.85,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <section
      id="reveal"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-5 pb-16 pt-28 text-center"
    >
      {/* Golden & Blush Confetti */}
      {!prefersReducedMotion && (
        <div
          className={`pointer-events-none fixed inset-0 z-30 transition-opacity duration-1000 ${
            showConfetti ? 'opacity-90' : 'opacity-0'
          }`}
          aria-hidden="true"
        >
          <Confetti
            width={windowSize.width}
            height={windowSize.height}
            numberOfPieces={showConfetti ? (windowSize.width < 640 ? 110 : 180) : 0}
            recycle={showConfetti}
            gravity={0.11}
            colors={['#F6D88C', '#F8C8DC', '#E8A0BF', '#DCCBFA', '#FFF7ED', '#702C48']}
          />
        </div>
      )}

      {/* Cinematic warm spotlight */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-radial from-champagne-gold/30 via-blush-pink/20 to-transparent blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-20 mx-auto flex max-w-2xl flex-col items-center">
        {/* Eyebrow pill */}
        <motion.div
          variants={revealTextVariants}
          initial="hidden"
          animate="visible"
          custom={0.12}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-champagne-gold/60 bg-warm-cream/85 px-4 py-1.5 text-xs font-medium tracking-wide text-deep-rose/85 shadow-sm backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-amber-500" />
          <span>{REVEAL_CONTENT.badge}</span>
        </motion.div>

        {/* Hero Animated Birthday Cake Emblem */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-8 flex flex-col items-center"
        >
          {/* Warm halo behind cake */}
          <div
            className="absolute -inset-6 rounded-full bg-champagne-gold/25 blur-2xl"
            aria-hidden="true"
          />

          <div className="relative flex flex-col items-center">
            {/* Three glowing candles with flickering flames */}
            <div className="relative z-10 flex items-end gap-5">
              {[0, 1, 2].map((candleIdx) => (
                <div key={candleIdx} className="relative flex flex-col items-center">
                  {/* Flame */}
                  <div className="relative mb-0.5 h-6 w-4">
                    <span
                      className="animate-flame absolute bottom-0 left-1/2 block h-5 w-3 rounded-[50%_50%_50%_50%/68%_68%_32%_32%] bg-gradient-to-t from-amber-500 via-amber-300 to-white"
                      style={{
                        boxShadow: '0 0 14px rgba(251, 191, 36, 0.95), 0 0 28px rgba(246, 216, 140, 0.7)',
                        animationDelay: `${candleIdx * 0.22}s`,
                      }}
                    />
                  </div>
                  {/* Wick */}
                  <span className="h-1.5 w-[2px] bg-deep-rose/70" />
                  {/* Candle body */}
                  <div
                    className={`w-2.5 rounded-t-sm shadow-sm ${
                      candleIdx === 1
                        ? 'h-10 bg-gradient-to-b from-champagne-gold to-amber-300'
                        : 'h-8 bg-gradient-to-b from-blush-pink to-dusty-rose'
                    }`}
                  />
                </div>
              ))}
            </div>

            {/* Frosted top tier */}
            <div className="relative -mt-0.5 h-11 w-32 rounded-t-2xl border border-white/70 bg-gradient-to-b from-warm-cream to-soft-pink shadow-md">
              {/* Scalloped frosting drip */}
              <div className="flex justify-around pt-1">
                {Array.from({ length: 6 }).map((_, i) => (
                  <span
                    key={i}
                    className="h-3 w-4 rounded-b-full bg-blush-pink/85"
                  />
                ))}
              </div>
              <Heart className="mx-auto mt-1 h-3.5 w-3.5 fill-dusty-rose/70 text-dusty-rose" />
            </div>

            {/* Frosted bottom tier */}
            <div className="relative h-14 w-44 rounded-t-2xl rounded-b-xl border border-white/70 bg-gradient-to-b from-blush-pink/90 to-dusty-rose/85 shadow-lg">
              <div className="flex justify-around">
                {Array.from({ length: 7 }).map((_, i) => (
                  <span
                    key={i}
                    className="h-3.5 w-5 rounded-b-full bg-warm-cream/95 shadow-sm"
                  />
                ))}
              </div>
              {/* Pearls trim */}
              <div className="mt-4 flex justify-center gap-2.5">
                {Array.from({ length: 7 }).map((_, i) => (
                  <span key={i} className="h-1.5 w-1.5 rounded-full bg-champagne-gold shadow-sm" />
                ))}
              </div>
            </div>

            {/* Cake pedestal */}
            <div className="h-2.5 w-52 rounded-full bg-gradient-to-r from-champagne-gold/70 via-warm-cream to-champagne-gold/70 shadow-md" />
            <div className="h-3 w-12 rounded-b-lg bg-champagne-gold/60" />
            <div className="h-1.5 w-24 rounded-full bg-champagne-gold/50" />
          </div>
        </motion.div>

        {/* Main Birthday Headline */}
        <motion.h1
          variants={revealTextVariants}
          initial="hidden"
          animate="visible"
          custom={0.42}
          className="font-display text-4xl font-bold leading-tight tracking-tight text-deep-rose sm:text-6xl"
        >
          {REVEAL_CONTENT.heading}
        </motion.h1>

        {/* Supporting Line */}
        <motion.p
          variants={revealTextVariants}
          initial="hidden"
          animate="visible"
          custom={0.68}
          className="mt-5 max-w-xl text-base leading-relaxed text-deep-rose/85 sm:text-lg"
        >
          {REVEAL_CONTENT.supporting}
        </motion.p>

        {/* Secondary Line */}
        <motion.p
          variants={revealTextVariants}
          initial="hidden"
          animate="visible"
          custom={0.9}
          className="mt-3 font-script text-2xl text-deep-rose/90 sm:text-3xl"
        >
          {REVEAL_CONTENT.secondary}
        </motion.p>

        {/* Continue Button */}
        <motion.div
          variants={revealTextVariants}
          initial="hidden"
          animate="visible"
          custom={1.12}
          className="mt-9"
        >
          <motion.button
            type="button"
            onClick={onContinue}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="group inline-flex items-center gap-2.5 rounded-full border border-white/70 bg-gradient-to-r from-deep-rose to-[#8A3659] px-7 py-3.5 text-sm font-medium text-warm-cream shadow-dreamy transition hover:shadow-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold sm:text-base"
          >
            <span>{REVEAL_CONTENT.ctaLabel}</span>
            <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

export default BirthdayReveal;
