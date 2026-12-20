import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import useReducedMotion from '../hooks/useReducedMotion';

const PALETTES = [
  {
    fill: 'rgba(248, 200, 220, 0.78)',
    highlight: 'rgba(255, 255, 255, 0.65)',
    rim: 'rgba(232, 160, 191, 0.5)',
  },
  {
    fill: 'rgba(220, 203, 250, 0.72)',
    highlight: 'rgba(255, 255, 255, 0.6)',
    rim: 'rgba(182, 155, 232, 0.45)',
  },
  {
    fill: 'rgba(255, 247, 237, 0.82)',
    highlight: 'rgba(255, 255, 255, 0.75)',
    rim: 'rgba(246, 216, 140, 0.55)',
  },
  {
    fill: 'rgba(232, 160, 191, 0.62)',
    highlight: 'rgba(255, 240, 245, 0.65)',
    rim: 'rgba(112, 44, 72, 0.22)',
  },
  {
    fill: 'rgba(255, 255, 255, 0.34)',
    highlight: 'rgba(255, 255, 255, 0.7)',
    rim: 'rgba(248, 200, 220, 0.6)',
  },
];

/**
 * Floating pastel & translucent balloons rising with independent sway & rotation.
 */
export function FloatingBalloons({ count = 9, mode = 'ambient', zIndex = 'z-0' }) {
  const prefersReducedMotion = useReducedMotion();

  const balloons = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const palette = PALETTES[i % PALETTES.length];
      const size = 40 + ((i * 13) % 34); // 40px - 73px width
      const left = 5 + ((i * 11.7) % 88);
      const duration = mode === 'celebration' ? 11 + (i % 5) * 2.2 : 16 + (i % 6) * 2.5;
      const delay = mode === 'celebration' ? (i % 6) * 0.45 : (i % 7) * 1.4;
      const driftX = (i % 2 === 0 ? 1 : -1) * (14 + (i % 4) * 8);
      const rotateStart = (i % 2 === 0 ? -1 : 1) * (3 + (i % 4));
      const rotateEnd = -rotateStart;

      return {
        id: i,
        palette,
        width: size,
        height: Math.round(size * 1.24),
        left,
        duration,
        delay,
        driftX,
        rotateStart,
        rotateEnd,
        hideOnSmallMobile: i > 6,
      };
    });
  }, [count, mode]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      className={`pointer-events-none fixed inset-0 overflow-hidden ${zIndex}`}
      aria-hidden="true"
    >
      {balloons.map((b) => (
        <motion.div
          key={b.id}
          initial={{
            y: '112vh',
            x: 0,
            rotate: b.rotateStart,
            opacity: 0,
          }}
          animate={{
            y: '-24vh',
            x: [0, b.driftX, -b.driftX * 0.6, b.driftX * 0.4, 0],
            rotate: [b.rotateStart, b.rotateEnd, b.rotateStart],
            opacity: [0, 0.88, 0.88, 0.72, 0],
          }}
          transition={{
            duration: b.duration,
            delay: b.delay,
            repeat: Infinity,
            ease: 'linear',
            x: {
              duration: b.duration * 0.5,
              repeat: Infinity,
              repeatType: 'mirror',
              ease: 'easeInOut',
            },
            rotate: {
              duration: 5.5,
              repeat: Infinity,
              repeatType: 'mirror',
              ease: 'easeInOut',
            },
          }}
          style={{
            left: `${b.left}%`,
            width: `${b.width}px`,
            willChange: 'transform, opacity',
          }}
          className={`absolute bottom-0 ${b.hideOnSmallMobile ? 'hidden sm:block' : 'block'}`}
        >
          {/* Balloon body */}
          <div
            className="relative mx-auto rounded-[50%_50%_48%_48%/46%_46%_54%_54%] backdrop-blur-[2px]"
            style={{
              width: `${b.width}px`,
              height: `${b.height}px`,
              background: `radial-gradient(circle at 32% 28%, ${b.palette.highlight}, ${b.palette.fill} 62%, ${b.palette.rim} 100%)`,
              border: `1px solid ${b.palette.rim}`,
              boxShadow: 'inset -6px -10px 16px rgba(112, 44, 72, 0.08), 0 12px 24px rgba(232, 160, 191, 0.16)',
            }}
          >
            {/* Specular highlight */}
            <div
              className="absolute left-[22%] top-[16%] h-[28%] w-[18%] rotate-[-22deg] rounded-full bg-white/60 blur-[1px]"
            />
            {/* Balloon knot */}
            <div
              className="absolute -bottom-1.5 left-1/2 h-2 w-2.5 -translate-x-1/2 rounded-b-sm"
              style={{ backgroundColor: b.palette.rim }}
            />
          </div>

          {/* Delicate string */}
          <svg
            viewBox="0 0 24 68"
            className="mx-auto -mt-0.5 h-16 w-6 opacity-50"
            fill="none"
          >
            <path
              d="M12 0 C17 16, 7 32, 13 48 C16 56, 11 63, 12 68"
              stroke="rgba(112, 44, 72, 0.35)"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

export default FloatingBalloons;
