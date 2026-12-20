import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Mail, Sparkles } from 'lucide-react';
import { ENVELOPE_CONTENT } from '../data/birthdayContent';
import useReducedMotion from '../hooks/useReducedMotion';

/**
 * Interactive 3D cream envelope with pink wax seal that unfolds to slide out
 * a warm closing note while transforming the atmosphere behind it.
 */
export function SecretEnvelope({ onOpenChange }) {
  const prefersReducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    const nextState = !isOpen;
    setIsOpen(nextState);
    if (onOpenChange) {
      onOpenChange(nextState);
    }
  };

  return (
    <section
      id="secret-envelope"
      className="relative overflow-hidden px-5 py-24 transition-colors duration-1000 sm:px-8 sm:py-32"
      style={{
        background: isOpen
          ? 'radial-gradient(circle at 50% 45%, rgba(246, 216, 140, 0.34), rgba(248, 200, 220, 0.42) 48%, rgba(220, 203, 250, 0.25) 100%)'
          : 'transparent',
      }}
    >
      {/* Soft glowing spotlight */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-all duration-1000 ${
          isOpen ? 'bg-champagne-gold/35 scale-110' : 'bg-blush-pink/35 scale-100'
        }`}
      />

      {/* Floating hearts when letter is opened */}
      <AnimatePresence>
        {isOpen && !prefersReducedMotion && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {[15, 28, 44, 62, 76, 88].map((leftPct, i) => (
              <motion.div
                key={leftPct}
                initial={{ opacity: 0, y: 80, scale: 0.6 }}
                animate={{
                  opacity: [0, 0.78, 0],
                  y: [-20, -240],
                  x: [0, i % 2 === 0 ? 16 : -16],
                  scale: [0.6, 1.15, 0.9],
                }}
                transition={{
                  duration: 4.5 + (i % 3),
                  delay: i * 0.35,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
                style={{ left: `${leftPct}%`, bottom: '18%' }}
                className="absolute text-dusty-rose/70"
              >
                <Heart className="h-4 w-4 fill-current" />
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        {/* Heading */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-blush-pink bg-warm-cream/90 px-4 py-1 text-xs font-medium uppercase tracking-widest text-deep-rose/75 shadow-sm">
            <Mail className="h-3.5 w-3.5 text-dusty-rose" />
            {ENVELOPE_CONTENT.eyebrow}
          </span>

          <h2 className="mt-4 font-display text-3xl font-semibold text-deep-rose sm:text-5xl">
            {ENVELOPE_CONTENT.heading}
          </h2>

          <p className="mt-3 text-sm text-deep-rose/75 sm:text-base">
            {ENVELOPE_CONTENT.prompt}
          </p>
        </motion.div>

        {/* 3D Interactive Envelope Stage */}
        <div className="relative mx-auto mt-12 flex flex-col items-center">
          {/* Closed / Opening 3D Envelope */}
          <div className="perspective-1200 relative w-full max-w-[360px]">
            {/* Ambient sparkles around envelope */}
            {!prefersReducedMotion && (
              <>
                <motion.span
                  aria-hidden="true"
                  animate={{ opacity: [0.4, 1, 0.4], scale: [0.85, 1.2, 0.85] }}
                  transition={{ duration: 2.8, repeat: Infinity }}
                  className="absolute -left-3 -top-4 text-amber-400"
                >
                  <Sparkles className="h-5 w-5" />
                </motion.span>
                <motion.span
                  aria-hidden="true"
                  animate={{ opacity: [0.4, 1, 0.4], scale: [0.85, 1.2, 0.85] }}
                  transition={{ duration: 3.2, delay: 0.9, repeat: Infinity }}
                  className="absolute -right-3 -top-2 text-dusty-rose"
                >
                  <Sparkles className="h-4 w-4" />
                </motion.span>
              </>
            )}

            {/* Envelope Chassis */}
            <motion.div
              animate={
                isOpen
                  ? { y: 12, scale: 0.97 }
                  : { y: 0, scale: 1 }
              }
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="paper-grain relative mx-auto h-52 w-full overflow-visible rounded-2xl border border-champagne-gold/60 bg-gradient-to-br from-[#FFFDF8] to-warm-cream shadow-dreamy"
            >
              {/* Inner envelope lining */}
              <div
                aria-hidden="true"
                className="absolute inset-2 rounded-xl bg-gradient-to-b from-blush-pink/35 to-soft-pink/55"
              />

              {/* Sliding peek card inside envelope before expanding */}
              <motion.div
                initial={false}
                animate={
                  isOpen
                    ? { y: -38, opacity: 1 }
                    : { y: 0, opacity: 0.4 }
                }
                transition={{ duration: 0.65, delay: isOpen ? 0.25 : 0 }}
                className="absolute inset-x-5 top-4 h-36 rounded-xl border border-blush-pink/50 bg-[#FFFDF9] p-4 shadow-sm"
              >
                <p className="font-script text-xl text-deep-rose/80">
                  For Billi ❤️
                </p>
              </motion.div>

              {/* Left & right diagonal pocket folds */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
              >
                <div
                  className="absolute bottom-0 left-0 h-full w-full bg-warm-cream/95"
                  style={{ clipPath: 'polygon(0 0, 52% 54%, 0 100%)' }}
                />
                <div
                  className="absolute bottom-0 right-0 h-full w-full bg-[#FBF1E4]"
                  style={{ clipPath: 'polygon(100% 0, 48% 54%, 100% 100%)' }}
                />
                <div
                  className="absolute bottom-0 left-0 h-full w-full border-t border-champagne-gold/30 bg-gradient-to-t from-[#F7E8D8] to-warm-cream"
                  style={{ clipPath: 'polygon(0 100%, 50% 45%, 100% 100%)' }}
                />
              </div>

              {/* Tiny heart decoration on envelope pocket */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 left-1/2 z-10 -translate-x-1/2 text-dusty-rose/65"
              >
                <Heart className="h-4 w-4 fill-current" />
              </div>

              {/* 3D Animated Top Flap */}
              <motion.div
                initial={false}
                animate={{
                  rotateX: isOpen ? -175 : 0,
                  zIndex: isOpen ? 0 : 25,
                }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'top center' }}
                className="preserve-3d pointer-events-none absolute inset-x-0 top-0 h-32"
              >
                {/* Front of flap */}
                <div
                  className="backface-hidden absolute inset-0 rounded-t-2xl bg-gradient-to-b from-warm-cream to-[#F7E6D5] drop-shadow-sm"
                  style={{ clipPath: 'polygon(0 0, 100% 0, 50% 94%)' }}
                />
                {/* Back of flap when opened */}
                <div
                  className="backface-hidden absolute inset-0 rounded-t-2xl bg-blush-pink/45"
                  style={{
                    transform: 'rotateX(180deg)',
                    clipPath: 'polygon(0 0, 100% 0, 50% 94%)',
                  }}
                />
              </motion.div>

              {/* Pink Wax Seal */}
              <motion.button
                type="button"
                onClick={handleToggle}
                aria-label={isOpen ? 'Close envelope' : 'Break wax seal and open envelope'}
                animate={
                  isOpen
                    ? { scale: 0.65, opacity: 0, y: -14 }
                    : { scale: 1, opacity: 1, y: 0 }
                }
                whileHover={isOpen || prefersReducedMotion ? undefined : { scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                transition={{ duration: 0.4 }}
                className={`absolute left-1/2 top-[46%] z-30 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white/60 bg-gradient-to-br from-blush-pink via-dusty-rose to-deep-rose/85 text-warm-cream shadow-lg ${
                  isOpen ? 'pointer-events-none' : 'cursor-pointer'
                }`}
              >
                <Heart className="h-6 w-6 fill-warm-cream/90 text-warm-cream" />
              </motion.button>
            </motion.div>
          </div>

          {/* Open / Fold CTA Button */}
          <div className="mt-8">
            <motion.button
              type="button"
              onClick={handleToggle}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-deep-rose via-[#8A3659] to-deep-rose px-7 py-3.5 text-sm font-medium text-warm-cream shadow-dreamy transition hover:shadow-glow sm:text-base"
            >
              <Mail className="h-4 w-4 text-champagne-gold" />
              <span>
                {isOpen ? ENVELOPE_CONTENT.closeLabel : ENVELOPE_CONTENT.buttonLabel}
              </span>
            </motion.button>
          </div>

          {/* Sliding Revealed Letter Sheet */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                key="secret-letter-card"
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 48, scale: 0.94 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 28, scale: 0.96 }
                }
                transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="paper-grain relative mt-10 w-full rounded-[2rem] border border-champagne-gold/70 bg-[#FFFDF9] p-7 text-left shadow-dreamy sm:p-11"
                style={{
                  boxShadow:
                    '0 0 44px rgba(246, 216, 140, 0.35), 0 24px 60px -15px rgba(112, 44, 72, 0.22)',
                }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-blush-pink/50"
                />

                <div className="relative z-10 space-y-4 text-[15px] leading-relaxed text-deep-rose/90 sm:text-base">
                  {ENVELOPE_CONTENT.paragraphs.map((paragraph, index) => (
                    <motion.p
                      key={index}
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.55, delay: 0.25 + index * 0.1 }}
                      className={
                        index === 0
                          ? 'font-script text-3xl font-semibold text-deep-rose'
                          : index === ENVELOPE_CONTENT.paragraphs.length - 1
                          ? 'pt-1 font-medium text-deep-rose'
                          : ''
                      }
                    >
                      {paragraph}
                    </motion.p>
                  ))}

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.95 }}
                    className="border-t border-blush-pink/45 pt-5 text-right"
                  >
                    <p className="font-script text-2xl text-deep-rose sm:text-3xl">
                      {ENVELOPE_CONTENT.signature}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default SecretEnvelope;
