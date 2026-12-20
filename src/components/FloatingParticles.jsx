import React, { useEffect, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import useReducedMotion from '../hooks/useReducedMotion';

/**
 * Ambient sparkles, twinkling stars, floating hearts, and lightweight canvas dust motes.
 */
export function FloatingParticles({ density = 'normal', showHearts = true, zIndex = 'z-0' }) {
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef(null);

  const stars = useMemo(() => {
    const total = density === 'rich' ? 22 : 14;
    return Array.from({ length: total }, (_, i) => ({
      id: i,
      left: `${6 + ((i * 19.3) % 88)}%`,
      top: `${7 + ((i * 23.7) % 86)}%`,
      size: 6 + (i % 4) * 3,
      duration: 2.6 + (i % 5) * 0.7,
      delay: (i % 6) * 0.55,
      color: i % 3 === 0 ? '#F6D88C' : i % 3 === 1 ? '#FFFFFF' : '#F8C8DC',
    }));
  }, [density]);

  const hearts = useMemo(() => {
    if (!showHearts) return [];
    const total = density === 'rich' ? 10 : 7;
    return Array.from({ length: total }, (_, i) => ({
      id: i,
      left: `${8 + ((i * 14.2) % 84)}%`,
      duration: 12 + (i % 5) * 2.4,
      delay: (i % 5) * 1.6,
      size: 11 + (i % 4) * 3,
      drift: (i % 2 === 0 ? 1 : -1) * (12 + (i % 3) * 6),
    }));
  }, [density, showHearts]);

  // Lightweight canvas golden dust & subtle glowing trails
  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animationId;
    let width = 0;
    let height = 0;

    const isMobile = window.innerWidth < 640;
    const particleCount = isMobile ? 20 : 36;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.1 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.18 - Math.random() * 0.28,
      alpha: 0.25 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      gold: Math.random() > 0.35,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.phase += 0.025;

        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        const twinkle = 0.55 + 0.45 * Math.sin(p.phase);
        const opacity = p.alpha * twinkle;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold
          ? `rgba(246, 216, 140, ${opacity.toFixed(3)})`
          : `rgba(248, 200, 220, ${opacity.toFixed(3)})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.gold ? 'rgba(246, 216, 140, 0.7)' : 'rgba(232, 160, 191, 0.6)';
        ctx.fill();
      }
      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(animationId);
    };
  }, [prefersReducedMotion]);

  return (
    <div className={`pointer-events-none fixed inset-0 overflow-hidden ${zIndex}`} aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Twinkling 4-point sparkles */}
      {!prefersReducedMotion &&
        stars.map((star) => (
          <motion.svg
            key={star.id}
            viewBox="0 0 24 24"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
            }}
            className="absolute"
            animate={{
              opacity: [0.15, 0.95, 0.2],
              scale: [0.75, 1.25, 0.8],
              rotate: [0, 35, 0],
            }}
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <path
              d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z"
              fill={star.color}
            />
          </motion.svg>
        ))}

      {/* Subtle floating heart silhouettes */}
      {!prefersReducedMotion &&
        hearts.map((heart) => (
          <motion.svg
            key={`heart-${heart.id}`}
            viewBox="0 0 24 24"
            style={{
              left: heart.left,
              width: `${heart.size}px`,
              height: `${heart.size}px`,
            }}
            className="absolute bottom-0 text-dusty-rose/45"
            initial={{ y: '108vh', x: 0, opacity: 0 }}
            animate={{
              y: '-14vh',
              x: [0, heart.drift, -heart.drift * 0.5, 0],
              opacity: [0, 0.52, 0.45, 0],
            }}
            transition={{
              duration: heart.duration,
              delay: heart.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <path
              fill="currentColor"
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            />
          </motion.svg>
        ))}
    </div>
  );
}

/**
 * Lightweight directional confetti burst canvas for celebratory clicks.
 */
export function ConfettiBurst({ triggerKey, origin = { x: 0.5, y: 0.55 } }) {
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!triggerKey || prefersReducedMotion) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ['#F8C8DC', '#E8A0BF', '#F6D88C', '#DCCBFA', '#FFF7ED', '#702C48'];
    const cx = width * origin.x;
    const cy = height * origin.y;

    const pieces = Array.from({ length: 64 }, () => {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.45;
      const speed = 5 + Math.random() * 9.5;
      return {
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.2,
        w: 5 + Math.random() * 6,
        h: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1,
        shape: Math.random() > 0.3 ? 'rect' : 'circle',
      };
    });

    let rafId;
    const step = () => {
      ctx.clearRect(0, 0, width, height);
      let alive = false;

      for (let i = 0; i < pieces.length; i += 1) {
        const p = pieces[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.22; // gentle gravity
        p.vx *= 0.986;
        p.rot += p.vRot;
        p.life -= 0.011;

        if (p.life > 0 && p.y < height + 30) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          if (p.shape === 'circle') {
            ctx.beginPath();
            ctx.arc(0, 0, p.w * 0.45, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          }
          ctx.restore();
        }
      }

      if (alive) {
        rafId = window.requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [triggerKey, origin.x, origin.y, prefersReducedMotion]);

  if (!triggerKey || prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
      aria-hidden="true"
    />
  );
}

export default FloatingParticles;
