import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Flame, RotateCcw, Sparkles, Star } from 'lucide-react';
import { CAKE_CONTENT } from '../data/birthdayContent';
import useReducedMotion from '../hooks/useReducedMotion';
import { ConfettiBurst } from './FloatingParticles';

const CANDLE_POSITIONS = [
  { id: 0, height: 'h-10', color: 'from-blush-pink to-dusty-rose' },
  { id: 1, height: 'h-12', color: 'from-pastel-lavender to-dusty-rose/80' },
  { id: 2, height: 'h-14', color: 'from-champagne-gold to-amber-300' },
  { id: 3, height: 'h-12', color: 'from-pastel-lavender to-dusty-rose/80' },
  { id: 4, height: 'h-10', color: 'from-blush-pink to-dusty-rose' },
];

/**
 * Interactive layered birthday cake with flickering candles, smoke wisps,
 * golden star glow, and celebratory confetti burst on blowing out candles.
 */
export function BirthdayCake({ onBlowCandles }) {
  const prefersReducedMotion = useReducedMotion();
  const [candlesLit, setCandlesLit] = useState(true);
  const [burstKey, setBurstKey] = useState(0);

  const handleBlow = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    setBurstKey((prev) => prev + 1);
    if (onBlowCandles) {
      onBlowCandles();
    }
  };

  const handleRelight = () => {
    setCandlesLit(true);
  };

  return (
    <section
      id="cake"
      className="relative mx-auto max-w-4xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <ConfettiBurst triggerKey={burstKey} origin={{ x: 0.5, y: 0.52 }} />

      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.22 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[2.25rem] border border-white/75 bg-gradient-to-b from-warm-cream/90 via-soft-pink/85 to-blush-pink/45 px-6 py-12 text-center shadow-dreamy backdrop-blur-md sm:px-12 sm:py-16"
      >
        {/* Ambient spotlight */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-all duration-1000 ${
            candlesLit ? 'bg-champagne-gold/30' : 'bg-pastel-lavender/35'
          }`}
        />

        {/* Twinkling celebration stars after wish is made */}
        <AnimatePresence>
          {!candlesLit && !prefersReducedMotion && (
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
              {[
                { left: '14%', top: '20%', delay: 0 },
                { left: '84%', top: '24%', delay: 0.2 },
                { left: '20%', top: '72%', delay: 0.35 },
                { left: '80%', top: '70%', delay: 0.15 },
                { left: '50%', top: '14%', delay: 0.25 },
              ].map((s, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 0.65, 1],
                    scale: [0.4, 1.25, 0.95, 1.15],
                    rotate: [0, 20, -10, 0],
                  }}
                  transition={{
                    duration: 2.6,
                    delay: s.delay,
                    repeat: Infinity,
                    repeatType: 'mirror',
                  }}
                  style={{ left: s.left, top: s.top }}
                  className="absolute text-amber-400"
                >
                  <Star className="h-5 w-5 fill-champagne-gold" />
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* Header */}
        <div className="relative z-10 mx-auto max-w-lg">
          <span className="inline-flex items-center gap-2 rounded-full border border-champagne-gold/70 bg-warm-cream/90 px-4 py-1 text-xs font-medium uppercase tracking-widest text-deep-rose/75 shadow-sm">
            <Flame className="h-3.5 w-3.5 text-amber-500" />
            {CAKE_CONTENT.eyebrow}
          </span>

          <h2 className="mt-4 font-display text-3xl font-semibold text-deep-rose sm:text-5xl">
            {CAKE_CONTENT.heading}
          </h2>

          <p className="mt-3 text-sm text-deep-rose/80 sm:text-base">
            {CAKE_CONTENT.instruction}
          </p>
        </div>

        {/* Layered Birthday Cake Illustration */}
        <div className="relative z-10 mx-auto mt-12 flex flex-col items-center">
          {/* Candles Row */}
          <div className="relative z-20 flex items-end justify-center gap-3.5 sm:gap-5">
            {CANDLE_POSITIONS.map((candle, idx) => (
              <div key={candle.id} className="relative flex flex-col items-center">
                {/* Flame OR Rising Smoke */}
                <div className="relative mb-0.5 h-8 w-5">
                  <AnimatePresence mode="wait">
                    {candlesLit ? (
                      <motion.div
                        key="lit-flame"
                        initial={{ opacity: 0, scale: 0.4 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.1, y: -8 }}
                        transition={{ duration: 0.35 }}
                        className="relative h-full w-full"
                      >
                        {/* Ambient warm halo */}
                        <span
                          className="absolute -inset-2 rounded-full bg-amber-300/35 blur-md"
                          aria-hidden="true"
                        />
                        {/* Outer flame */}
                        <span
                          className="animate-flame absolute bottom-0 left-1/2 block h-6 w-3.5 rounded-[50%_50%_50%_50%/68%_68%_32%_32%] bg-gradient-to-t from-orange-400 via-amber-300 to-white"
                          style={{
                            animationDelay: `${idx * 0.18}s`,
                            boxShadow:
                              '0 0 14px rgba(251, 191, 36, 0.95), 0 0 28px rgba(246, 216, 140, 0.75)',
                          }}
                        />
                        {/* Inner bright teardrop */}
                        <span
                          className="animate-flame absolute bottom-0.5 left-1/2 block h-3 w-1.5 rounded-full bg-white/95"
                          style={{ animationDelay: `${idx * 0.18}s` }}
                        />
                      </motion.div>
                    ) : (
                      !prefersReducedMotion && (
                        <motion.div
                          key="smoke-wisp"
                          initial={{ opacity: 0.75, y: 2, scale: 0.6 }}
                          animate={{
                            opacity: [0.75, 0.45, 0],
                            y: [-2, -26, -46],
                            x: [0, idx % 2 === 0 ? 7 : -7, idx % 2 === 0 ? -4 : 5],
                            scale: [0.6, 1.3, 1.8],
                          }}
                          transition={{ duration: 1.8, delay: idx * 0.06, ease: 'easeOut' }}
                          className="absolute bottom-0 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-deep-rose/20 blur-[3px]"
                        />
                      )
                    )}
                  </AnimatePresence>
                </div>

                {/* Wick */}
                <span className="h-1.5 w-[2px] rounded-full bg-deep-rose/80" />

                {/* Wax Body */}
                <div
                  className={`w-3 rounded-t-sm bg-gradient-to-b shadow-sm sm:w-3.5 ${candle.height} ${candle.color}`}
                >
                  <div className="mx-auto mt-1 h-full w-1 rounded-full bg-white/25" />
                </div>
              </div>
            ))}
          </div>

          {/* Top Cake Tier */}
          <div className="relative -mt-0.5 h-14 w-40 rounded-t-3xl border border-white/80 bg-gradient-to-b from-[#FFFDF9] to-soft-pink shadow-md sm:w-52">
            {/* Rose frosting drip */}
            <div className="flex justify-around">
              {Array.from({ length: 7 }).map((_, i) => (
                <span
                  key={i}
                  className="h-4 w-5 rounded-b-full bg-gradient-to-b from-blush-pink to-dusty-rose/85 shadow-sm"
                />
              ))}
            </div>
            {/* Sprinkles */}
            <div className="mt-3 flex justify-center gap-4">
              {['bg-champagne-gold', 'bg-dusty-rose', 'bg-pastel-lavender', 'bg-champagne-gold'].map(
                (dot, idx) => (
                  <span key={idx} className={`h-1.5 w-3 rounded-full ${dot}`} />
                )
              )}
            </div>
          </div>

          {/* Middle Cake Tier */}
          <div className="relative h-16 w-52 rounded-t-2xl border border-white/75 bg-gradient-to-b from-blush-pink/95 to-dusty-rose/85 shadow-lg sm:w-72">
            <div className="flex justify-around">
              {Array.from({ length: 9 }).map((_, i) => (
                <span
                  key={i}
                  className="h-4 w-5 rounded-b-full bg-warm-cream shadow-sm"
                />
              ))}
            </div>
            <div className="mt-4 flex justify-center gap-3">
              {Array.from({ length: 9 }).map((_, i) => (
                <span
                  key={i}
                  className="h-2 w-2 rounded-full bg-champagne-gold shadow-sm"
                />
              ))}
            </div>
          </div>

          {/* Bottom Cake Tier */}
          <div className="relative h-16 w-64 rounded-t-2xl rounded-b-xl border border-white/75 bg-gradient-to-b from-pastel-lavender/90 via-blush-pink/85 to-dusty-rose/80 shadow-xl sm:w-80">
            <div className="flex justify-around">
              {Array.from({ length: 10 }).map((_, i) => (
                <span
                  key={i}
                  className="h-3.5 w-5 rounded-b-full bg-warm-cream/95"
                />
              ))}
            </div>
            <p className="mt-3.5 font-script text-xl text-deep-rose/90">
              Happy Birthday Sam
            </p>
          </div>

          {/* Gold Pedestal Stand */}
          <div className="h-3 w-72 max-w-full rounded-full bg-gradient-to-r from-champagne-gold/70 via-warm-cream to-champagne-gold/70 shadow-md sm:w-96" />
          <div className="h-5 w-16 rounded-b-xl bg-gradient-to-b from-champagne-gold/80 to-champagne-gold/55 shadow-sm" />
          <div className="h-2 w-32 rounded-full bg-champagne-gold/70 shadow-sm" />
        </div>

        {/* Action & Wish Reveal */}
        <div className="relative z-10 mt-10 min-h-[110px]">
          <AnimatePresence mode="wait">
            {candlesLit ? (
              <motion.div
                key="blow-btn"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
              >
                <motion.button
                  type="button"
                  onClick={handleBlow}
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                  className="animate-button-glow inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-deep-rose via-[#8A3659] to-deep-rose px-8 py-4 text-sm font-medium text-warm-cream shadow-glow sm:text-base"
                >
                  <Sparkles className="h-4 w-4 text-champagne-gold" />
                  <span>{CAKE_CONTENT.buttonLabel}</span>
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="wish-reveal"
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 16, filter: 'blur(6px)' }
                }
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto max-w-md space-y-3"
              >
                <p className="font-display text-2xl font-semibold text-deep-rose sm:text-3xl">
                  {CAKE_CONTENT.wishReveal}
                </p>
                <p className="text-sm leading-relaxed text-deep-rose/80">
                  {CAKE_CONTENT.wishSubtext}
                </p>
                <button
                  type="button"
                  onClick={handleRelight}
                  className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-dusty-rose/60 bg-warm-cream/85 px-4 py-1.5 text-xs font-medium text-deep-rose/80 transition hover:bg-white hover:text-deep-rose"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{CAKE_CONTENT.relightLabel}</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}

export default BirthdayCake;
