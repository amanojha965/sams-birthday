import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import useReducedMotion from '../hooks/useReducedMotion';

/**
 * Festive string of warm golden fairy lights hanging across the top edge.
 * Uses randomized brightness flicker and soft glowing halos.
 */
export function FairyLights({ variant = 'fixed', density = 'normal' }) {
  const prefersReducedMotion = useReducedMotion();

  const bulbs = useMemo(() => {
    const count = density === 'rich' ? 17 : 13;
    return Array.from({ length: count }, (_, index) => {
      const progress = index / (count - 1);
      // Gentle double-swag curve so lights drape naturally across the top
      const swagA = Math.sin(progress * Math.PI * 2);
      const yOffset = 14 + Math.abs(swagA) * 26;
      const size = index % 3 === 0 ? 11 : index % 2 === 0 ? 9 : 8;
      const duration = 2.4 + ((index * 0.47) % 2.1);
      const delay = ((index * 0.31) % 2.2).toFixed(2);
      const warmTint =
        index % 4 === 0
          ? '#F6D88C'
          : index % 4 === 1
          ? '#FFE8B6'
          : index % 4 === 2
          ? '#F8C8DC'
          : '#FFF7ED';

      return {
        id: index,
        leftPercent: 3 + progress * 94,
        yOffset,
        size,
        duration: `${duration.toFixed(2)}s`,
        delay: `${delay}s`,
        warmTint,
        hideOnMobile: index % 2 === 1 && count > 13,
      };
    });
  }, [density]);

  const wrapperClass =
    variant === 'fixed'
      ? 'pointer-events-none fixed inset-x-0 top-0 z-30 h-24 overflow-hidden'
      : 'pointer-events-none absolute inset-x-0 top-0 z-20 h-24 overflow-hidden';

  return (
    <div className={wrapperClass} aria-hidden="true">
      {/* Delicate wire */}
      <svg
        viewBox="0 0 1200 72"
        preserveAspectRatio="none"
        className="h-16 w-full opacity-60"
      >
        <path
          d="M 0,10 Q 300,56 600,14 Q 900,56 1200,10"
          fill="none"
          stroke="rgba(112, 44, 72, 0.25)"
          strokeWidth="1.5"
        />
        <path
          d="M 0,10 Q 300,56 600,14 Q 900,56 1200,10"
          fill="none"
          stroke="rgba(246, 216, 140, 0.45)"
          strokeWidth="0.9"
          strokeDasharray="3 3"
        />
      </svg>

      {/* Individual glowing bulbs */}
      {bulbs.map((bulb) => (
        <motion.div
          key={bulb.id}
          initial={prefersReducedMotion ? { opacity: 0.9 } : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: bulb.id * 0.03 }}
          style={{
            left: `${bulb.leftPercent}%`,
            top: `${bulb.yOffset}px`,
            '--bulb-duration': bulb.duration,
            '--bulb-delay': bulb.delay,
          }}
          className={`absolute -translate-x-1/2 ${bulb.hideOnMobile ? 'hidden sm:block' : 'block'}`}
        >
          <div className="flex flex-col items-center">
            <span className="h-2 w-[2px] rounded-full bg-deep-rose/30" />
            <span className="h-1.5 w-2 rounded-t-sm bg-champagne-gold/80 shadow-sm" />
            <span
              className="animate-fairy-bulb relative block rounded-full"
              style={{
                width: `${bulb.size}px`,
                height: `${bulb.size + 2}px`,
                background: `radial-gradient(circle at 35% 30%, #FFFFFF, ${bulb.warmTint} 68%, rgba(246, 216, 140, 0.85) 100%)`,
                boxShadow: `0 0 ${bulb.size * 1.4}px ${bulb.warmTint}, 0 0 ${bulb.size * 2.8}px rgba(246, 216, 140, 0.55)`,
              }}
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default FairyLights;
