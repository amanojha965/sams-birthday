import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Music, Pause, Play, SlidersHorizontal, Volume2, VolumeX } from 'lucide-react';
import { AUDIO_CONFIG } from '../data/birthdayContent';

let sharedSfxContext = null;

function getSfxContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedSfxContext) {
    sharedSfxContext = new AudioCtx();
  }
  if (sharedSfxContext.state === 'suspended') {
    sharedSfxContext.resume().catch(() => {});
  }
  return sharedSfxContext;
}

/**
 * Gentle, optional Web Audio sound effects for tactile interactions.
 */
export const soundEffects = {
  playSparkle(muted = false) {
    if (muted) return;
    const ctx = getSfxContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [659.25, 880, 1046.5, 1318.5];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.055);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.055);
      gain.gain.exponentialRampToValueAtTime(0.045, now + idx * 0.055 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.055 + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.055);
      osc.stop(now + idx * 0.055 + 0.48);
    });
  },

  playCandleBlow(muted = false) {
    if (muted) return;
    const ctx = getSfxContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // Soft airy puff followed by warm wish chime
    const bufferSize = Math.floor(ctx.sampleRate * 0.35);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(620, now);
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.05, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);

    // Chime right after blow
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + 0.16 + idx * 0.07);
      gain.gain.setValueAtTime(0.0001, now + 0.16 + idx * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.04, now + 0.16 + idx * 0.07 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16 + idx * 0.07 + 0.65);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + 0.16 + idx * 0.07);
      osc.stop(now + 0.16 + idx * 0.07 + 0.68);
    });
  },

  playEnvelopeOpen(muted = false) {
    if (muted) return;
    const ctx = getSfxContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    [587.33, 739.99, 880, 1174.66].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.038, now + idx * 0.08 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.7);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.72);
    });
  },
};

/**
 * Floating glassmorphic music & volume controller.
 * Attempts autoplay on page load with smooth fade-in, and falls back seamlessly
 * to starting on the very first touch/click anywhere if the browser blocks autoplay.
 */
export function MusicController({
  isPlaying,
  isMuted,
  volume,
  onTogglePlay,
  onToggleMute,
  onVolumeChange,
}) {
  const controllerRef = useRef(null);
  const audioRef = useRef(null);
  const fadeRafRef = useRef(null);
  const [showSlider, setShowSlider] = useState(false);
  const [awaitingGesture, setAwaitingGesture] = useState(false);
  const volumeRef = useRef(volume);
  const isMutedRef = useRef(isMuted);

  volumeRef.current = volume;
  isMutedRef.current = isMuted;

  const startFadeIn = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (fadeRafRef.current) {
      window.cancelAnimationFrame(fadeRafRef.current);
    }

    const targetVol = isMutedRef.current ? 0 : volumeRef.current;
    audio.volume = 0;

    const startTime = performance.now();
    const duration = 1500;
    const fadeIn = (now) => {
      const activeAudio = audioRef.current;
      if (!activeAudio || activeAudio.paused) return;
      const progress = Math.min((now - startTime) / duration, 1);
      const currentTarget = isMutedRef.current ? 0 : volumeRef.current;
      activeAudio.volume = currentTarget * progress;
      if (progress < 1) {
        fadeRafRef.current = window.requestAnimationFrame(fadeIn);
      }
    };

    if (targetVol > 0) {
      fadeRafRef.current = window.requestAnimationFrame(fadeIn);
    } else {
      audio.volume = 0;
    }
  };

  const attemptPlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.muted = isMutedRef.current;
    audio.volume = 0;

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          setAwaitingGesture(false);
          startFadeIn();
        })
        .catch(() => {
          // Browser blocked unmuted autoplay until first user gesture
          setAwaitingGesture(true);
        });
    } else {
      setAwaitingGesture(false);
      startFadeIn();
    }
  };

  // Sync play/pause state & attempt autoplay on initial load
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    if (fadeRafRef.current) {
      window.cancelAnimationFrame(fadeRafRef.current);
    }

    if (isPlaying) {
      attemptPlay();
    } else {
      setAwaitingGesture(false);
      audio.pause();
    }

    return () => {
      if (fadeRafRef.current) {
        window.cancelAnimationFrame(fadeRafRef.current);
      }
    };
  }, [isPlaying]);

  // If browser blocked autoplay on load, unlock playback on the very first touch/click/key
  useEffect(() => {
    if (!isPlaying || !awaitingGesture) return undefined;

    let unlocked = false;
    const handleFirstGesture = (event) => {
      if (unlocked) return;
      if (controllerRef.current && controllerRef.current.contains(event.target)) {
        return;
      }
      unlocked = true;
      window.removeEventListener('pointerdown', handleFirstGesture, true);
      window.removeEventListener('touchstart', handleFirstGesture, true);
      window.removeEventListener('keydown', handleFirstGesture, true);
      window.removeEventListener('click', handleFirstGesture, true);
      attemptPlay();
    };

    window.addEventListener('pointerdown', handleFirstGesture, { capture: true, passive: true });
    window.addEventListener('touchstart', handleFirstGesture, { capture: true, passive: true });
    window.addEventListener('keydown', handleFirstGesture, { capture: true, passive: true });
    window.addEventListener('click', handleFirstGesture, { capture: true, passive: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture, true);
      window.removeEventListener('touchstart', handleFirstGesture, true);
      window.removeEventListener('keydown', handleFirstGesture, true);
      window.removeEventListener('click', handleFirstGesture, true);
    };
  }, [isPlaying, awaitingGesture]);

  // Live volume / mute updates
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = isMuted;
    if (isPlaying && !audio.paused) {
      audio.volume = isMuted ? 0 : volume;
    }
  }, [isMuted, volume, isPlaying]);

  const handlePlayButtonClick = () => {
    if (isPlaying && awaitingGesture) {
      attemptPlay();
      return;
    }
    onTogglePlay();
  };

  const isActuallyPlaying = isPlaying && !awaitingGesture;

  return (
    <div ref={controllerRef} className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      <audio ref={audioRef} src={AUDIO_CONFIG.src} autoPlay loop preload="auto" playsInline />

      <div className="relative flex flex-col items-end gap-2">
        {/* Popover volume slider */}
        <AnimatePresence>
          {showSlider && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.94 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-3 rounded-2xl border border-white/70 bg-warm-cream/90 px-4 py-2.5 shadow-dreamy backdrop-blur-md"
            >
              <span className="text-[11px] font-medium uppercase tracking-wider text-deep-rose/70">
                Volume
              </span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.02"
                value={isMuted ? 0 : volume}
                onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                aria-label="Music volume"
                className="h-1.5 w-24 cursor-pointer appearance-none rounded-full bg-blush-pink accent-deep-rose"
              />
              <span className="w-7 text-right text-xs font-medium text-deep-rose/80">
                {isMuted ? '0%' : `${Math.round(volume * 100)}%`}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main glassmorphic pill */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex items-center gap-1.5 rounded-full border border-white/75 bg-warm-cream/80 p-1.5 shadow-dreamy backdrop-blur-md"
        >
          {/* Play / Pause */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={handlePlayButtonClick}
            aria-label={isActuallyPlaying ? 'Pause background music' : 'Play background music'}
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-blush-pink/80 to-pastel-lavender/75 px-3 py-1.5 text-xs font-medium text-deep-rose transition hover:from-blush-pink hover:to-pastel-lavender"
          >
            {isActuallyPlaying ? (
              <Pause className="h-3.5 w-3.5" />
            ) : (
              <Play className="h-3.5 w-3.5 fill-current" />
            )}
            <span className="hidden sm:inline">
              {isActuallyPlaying
                ? AUDIO_CONFIG.trackTitle
                : awaitingGesture
                ? 'Tap anywhere for music'
                : 'Play Music'}
            </span>
            {awaitingGesture && (
              <span className="inline text-[11px] sm:hidden">Tap for music</span>
            )}
            {isActuallyPlaying && !isMuted && (
              <span className="flex items-end gap-[2px]" aria-hidden="true">
                <span className="h-2 w-[2px] animate-pulse rounded-full bg-deep-rose/75" />
                <span className="h-3 w-[2px] animate-pulse rounded-full bg-deep-rose/75 [animation-delay:150ms]" />
                <span className="h-1.5 w-[2px] animate-pulse rounded-full bg-deep-rose/75 [animation-delay:300ms]" />
              </span>
            )}
            {!isActuallyPlaying && !awaitingGesture && <Music className="h-3.5 w-3.5 sm:hidden" />}
          </motion.button>

          {/* Mute / Unmute */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={onToggleMute}
            aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
            className="flex h-8 w-8 items-center justify-center rounded-full text-deep-rose/80 transition hover:bg-blush-pink/40 hover:text-deep-rose"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </motion.button>

          {/* Volume Slider Toggle */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowSlider((prev) => !prev)}
            aria-label="Adjust volume"
            aria-expanded={showSlider}
            className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
              showSlider
                ? 'bg-deep-rose text-warm-cream'
                : 'text-deep-rose/75 hover:bg-blush-pink/40 hover:text-deep-rose'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}

export default MusicController;
