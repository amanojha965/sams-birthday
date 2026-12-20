import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { INTRO_CONTENT } from '../data/birthdayContent';
import useReducedMotion from '../hooks/useReducedMotion';
import FairyLights from './FairyLights';
import FloatingBalloons from './FloatingBalloons';
import FloatingParticles, { ConfettiBurst } from './FloatingParticles';

/**
 * Full-screen atmospheric opening scene designed to build warmth & curiosity.
 */
export function IntroScreen({ onOpen }) {
  const prefersReducedMotion = useReducedMotion();
  const [burstKey, setBurstKey] = useState(0);
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenClick = () => {
    if (isOpening) return;
    setIsOpening(true);
    setBurstKey((prev) => prev + 1);
    window.setTimeout(() => {
      onOpen();
    }, prefersReducedMotion ? 50 : 420);
  };

  return (
    <motion.section
      key="intro-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 1.04, filter: 'blur(8px)' }
      }
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-5 py-20"
      style={{
        background:
          'radial-gradient(circle at 50% 18%, rgba(246, 216, 140, 0.32), transparent 52%), radial-gradient(circle at 18% 78%, rgba(220, 203, 250, 0.45), transparent 50%), linear-gradient(155deg, #F8C8DC 0%, #E8A0BF 42%, #D47FA6 100%)',
      }}
    >
      {/* Ambient cinematic bokeh glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="animate-bokeh absolute left-[12%] top-[22%] h-44 w-44 rounded-full bg-champagne-gold/25 blur-3xl" />
        <div
          className="animate-bokeh absolute right-[10%] top-[34%] h-56 w-56 rounded-full bg-warm-cream/25 blur-3xl"
          style={{ animationDelay: '2.5s' }}
        />
        <div
          className="animate-bokeh absolute bottom-[12%] left-[25%] h-64 w-64 rounded-full bg-pastel-lavender/30 blur-3xl"
          style={{ animationDelay: '4s' }}
        />
      </div>

      {/* Hanging fairy lights, balloons, and gentle particles */}
      <FairyLights variant="absolute" density="rich" />
      <FloatingBalloons count={8} mode="ambient" zIndex="z-10" />
      <FloatingParticles density="normal" showHearts zIndex="z-10" />
      <ConfettiBurst triggerKey={burstKey} origin={{ x: 0.5, y: 0.58 }} />

      {/* Center invitation glass card */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 26, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mx-auto w-full max-w-md rounded-[2rem] border border-white/60 bg-warm-cream/75 px-6 py-10 text-center shadow-dreamy backdrop-blur-xl sm:px-10 sm:py-12"
      >
        {/* Subtle decorative badge */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-champagne-gold/60 bg-soft-pink/85 px-4 py-1.5 text-xs font-medium tracking-wide text-deep-rose/85 shadow-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-amber-500" />
          <span>{INTRO_CONTENT.badge}</span>
        </motion.div>

        {/* Main Greeting */}
        <motion.h1
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.3, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl font-semibold tracking-tight text-deep-rose sm:text-5xl"
        >
          {INTRO_CONTENT.greeting}
        </motion.h1>

        {/* Personal Lead */}
        <motion.p
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.55, duration: 0.8 }}
          className="mt-4 font-script text-2xl text-deep-rose/90 sm:text-3xl"
        >
          {INTRO_CONTENT.lead}
        </motion.p>

        {/* Spring-animated Glowing CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="mt-8"
        >
          <motion.button
            type="button"
            onClick={handleOpenClick}
            disabled={isOpening}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 420, damping: 18 }}
            className="animate-button-glow group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-deep-rose via-[#8A3659] to-deep-rose px-7 py-4 text-base font-medium text-warm-cream shadow-glow transition focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold focus-visible:ring-offset-2 sm:w-auto"
          >
            <span className="relative z-10 flex items-center gap-2">
              {INTRO_CONTENT.ctaLabel}
            </span>
            <span
              aria-hidden="true"
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
            />
          </motion.button>
        </motion.div>

        {/* Playful tiny subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.05, duration: 0.7 }}
          className="mt-5 text-xs font-normal tracking-wide text-deep-rose/70"
        >
          {INTRO_CONTENT.subtitle}
        </motion.p>
      </motion.div>
    </motion.section>
  );
}

export default IntroScreen;
