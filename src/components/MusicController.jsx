import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Disc3, Music, Pause, Play, SlidersHorizontal, Volume2, VolumeX, X } from 'lucide-react';
import { AUDIO_CONFIG } from '../data/birthdayContent';
import useReducedMotion from '../hooks/useReducedMotion';

const MUSIC_STORAGE_KEY = 'musicEnabled';

let sharedSfxContext = null;
let globalAudioInstance = null;
let hasAttemptedInitialLoad = false;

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
 * Single global HTMLAudioElement shared across the entire application lifecycle.
 * Prevents duplicate audio tracks and preserves continuous playback across views.
 */
function getGlobalAudio() {
  if (typeof window === 'undefined') return null;
  if (!globalAudioInstance) {
    const audio = new Audio(AUDIO_CONFIG.src);
    audio.loop = true;
    audio.preload = 'auto';
    audio.setAttribute('playsinline', '');
    globalAudioInstance = audio;
  }
  return globalAudioInstance;
}

function readMusicPreference() {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(MUSIC_STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeMusicPreference(enabled) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(MUSIC_STORAGE_KEY, enabled ? 'true' : 'false');
  } catch {
    // Ignore storage errors in restricted environments
  }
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
 * Persistent global background music controller with autoplay, localStorage preference
 * (`musicEnabled`), graceful autoplay-blocked prompts, rotating disc, equalizer,
 * smooth fade-in, mute/unmute, and volume slider.
 */
export const MusicController = forwardRef(function MusicController(
  { onMutedChange },
  ref
) {
  const prefersReducedMotion = useReducedMotion();
  const prefersReducedMotionRef = useRef(prefersReducedMotion);
  prefersReducedMotionRef.current = prefersReducedMotion;

  const fadeRafRef = useRef(null);
  const targetVolumeRef = useRef(AUDIO_CONFIG.defaultVolume);
  const isFadingRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(() => {
    const audio = getGlobalAudio();
    return audio ? !audio.paused : false;
  });
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(AUDIO_CONFIG.defaultVolume);
  const [showSlider, setShowSlider] = useState(false);
  // 'initial' = blocked on first visit (minimal card); 'reload' = blocked after reload (small floating button); null = hidden
  const [blockedPrompt, setBlockedPrompt] = useState(null);
  const [audioError, setAudioError] = useState(false);

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current) {
      window.cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
    isFadingRef.current = false;
  }, []);

  const runFadeIn = useCallback(
    (audio) => {
      cancelFade();
      const target = targetVolumeRef.current;

      if (prefersReducedMotionRef.current || target <= 0) {
        audio.volume = target;
        return;
      }

      isFadingRef.current = true;
      audio.volume = 0;
      const startTime = performance.now();
      const durationMs = 1500;

      const tick = (now) => {
        if (!isFadingRef.current || audio.paused) {
          isFadingRef.current = false;
          return;
        }
        const progress = Math.min((now - startTime) / durationMs, 1);
        audio.volume = targetVolumeRef.current * progress;
        if (progress < 1) {
          fadeRafRef.current = window.requestAnimationFrame(tick);
        } else {
          isFadingRef.current = false;
          fadeRafRef.current = null;
        }
      };

      fadeRafRef.current = window.requestAnimationFrame(tick);
    },
    [cancelFade]
  );

  const startPlayback = useCallback(
    ({ resetToStart = false, persistPreference = false } = {}) => {
      const audio = getGlobalAudio();
      if (!audio) return;

      if (resetToStart) {
        try {
          audio.currentTime = 0;
        } catch {
          // Ignore seek error before metadata loads
        }
      }

      audio.loop = true;
      if (persistPreference) {
        writeMusicPreference(true);
      }

      if (!prefersReducedMotionRef.current && targetVolumeRef.current > 0) {
        isFadingRef.current = true;
        audio.volume = 0;
      } else {
        audio.volume = targetVolumeRef.current;
      }

      const playAttempt = audio.play();
      if (playAttempt && typeof playAttempt.then === 'function') {
        playAttempt
          .then(() => {
            setAudioError(false);
            setBlockedPrompt(null);
            setIsPlaying(true);
            runFadeIn(audio);
          })
          .catch(() => {
            isFadingRef.current = false;
            audio.volume = targetVolumeRef.current;
            setIsPlaying(false);
            const savedPref = readMusicPreference();
            setBlockedPrompt(savedPref === 'true' ? 'reload' : 'initial');
          });
      } else {
        setBlockedPrompt(null);
        setIsPlaying(true);
        runFadeIn(audio);
      }
    },
    [runFadeIn]
  );

  useImperativeHandle(
    ref,
    () => ({
      resumeIfPreviouslyEnabled() {
        const audio = getGlobalAudio();
        if (!audio || !audio.paused) return;
        if (readMusicPreference() === 'true') {
          startPlayback({ resetToStart: false });
        }
      },
    }),
    [startPlayback]
  );

  // Sync audio events and handle initial page-load / reload autoplay once
  useEffect(() => {
    const audio = getGlobalAudio();
    if (!audio) return undefined;

    const handlePlay = () => {
      setIsPlaying((prev) => (prev ? prev : true));
      setBlockedPrompt((prev) => (prev ? null : prev));
    };

    const handlePause = () => {
      cancelFade();
      setIsPlaying((prev) => (prev ? false : prev));
    };

    const handleVolumeChange = () => {
      setIsMuted((prev) => (prev !== audio.muted ? audio.muted : prev));
      if (!isFadingRef.current) {
        targetVolumeRef.current = audio.volume;
        setVolume((prev) => (Math.abs(prev - audio.volume) > 0.005 ? audio.volume : prev));
      }
    };

    const handleError = () => {
      cancelFade();
      setAudioError(true);
      setIsPlaying(false);
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('volumechange', handleVolumeChange);
    audio.addEventListener('error', handleError);

    if (!hasAttemptedInitialLoad) {
      hasAttemptedInitialLoad = true;
      const savedPref = readMusicPreference();

      // Autoplay on first visit (null) or when visitor previously enabled music ('true')
      if (savedPref === null || savedPref === 'true') {
        try {
          audio.currentTime = 0;
        } catch {
          // Ignore seek before metadata loads
        }

        if (!prefersReducedMotionRef.current && targetVolumeRef.current > 0) {
          isFadingRef.current = true;
          audio.volume = 0;
        } else {
          audio.volume = targetVolumeRef.current;
        }

        const playPromise = audio.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise
            .then(() => {
              setIsPlaying(true);
              setBlockedPrompt(null);
              runFadeIn(audio);
            })
            .catch(() => {
              isFadingRef.current = false;
              audio.volume = targetVolumeRef.current;
              setIsPlaying(false);
              setBlockedPrompt(savedPref === 'true' ? 'reload' : 'initial');
            });
        }
      }
    } else {
      setIsPlaying(!audio.paused);
      setIsMuted(audio.muted);
    }

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('volumechange', handleVolumeChange);
      audio.removeEventListener('error', handleError);
      cancelFade();
    };
  }, [cancelFade, runFadeIn]);

  const handleActivateFromPrompt = () => {
    const audio = getGlobalAudio();
    if (!audio) return;
    if (audio.muted) {
      audio.muted = false;
      setIsMuted(false);
      if (onMutedChange) onMutedChange(false);
    }
    startPlayback({ resetToStart: audio.currentTime === 0, persistPreference: true });
  };

  const handleTogglePlay = () => {
    const audio = getGlobalAudio();
    if (!audio) return;

    if (audio.paused) {
      if (audio.muted && volume > 0) {
        audio.muted = false;
        setIsMuted(false);
        if (onMutedChange) onMutedChange(false);
      }
      startPlayback({ resetToStart: false, persistPreference: true });
    } else {
      cancelFade();
      audio.pause();
      writeMusicPreference(false);
      setBlockedPrompt(null);
    }
  };

  const handleToggleMute = () => {
    const audio = getGlobalAudio();
    if (!audio) return;
    const nextMuted = !audio.muted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
    if (onMutedChange) {
      onMutedChange(nextMuted);
    }
  };

  const handleSliderChange = (event) => {
    const audio = getGlobalAudio();
    if (!audio) return;
    const nextVolume = parseFloat(event.target.value);
    cancelFade();
    targetVolumeRef.current = nextVolume;
    audio.volume = nextVolume;
    setVolume(nextVolume);

    if (nextVolume > 0 && audio.muted) {
      audio.muted = false;
      setIsMuted(false);
      if (onMutedChange) onMutedChange(false);
    }
  };

  return (
    <>
      {/* Minimal animated activation overlay when autoplay is blocked on first visit */}
      <AnimatePresence>
        {blockedPrompt === 'initial' && !isPlaying && !audioError && (
          <motion.div
            key="music-activation-overlay"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 bottom-20 z-50 mx-auto max-w-sm sm:bottom-24"
          >
            <div className="relative rounded-3xl border border-white/80 bg-warm-cream/95 px-6 py-5 text-center shadow-[0_14px_38px_rgba(232,160,191,0.55),0_0_26px_rgba(248,200,220,0.65)] backdrop-blur-xl">
              <button
                type="button"
                onClick={() => setBlockedPrompt(null)}
                aria-label="Dismiss music prompt"
                className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full text-deep-rose/55 transition hover:bg-blush-pink/40 hover:text-deep-rose"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mx-auto mb-2.5 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blush-pink to-pastel-lavender text-deep-rose shadow-sm">
                <Music className="h-4 w-4" />
              </div>

              <p className="font-display text-base font-medium text-deep-rose sm:text-[17px]">
                A little music makes everything more magical. 🎵
              </p>

              <motion.button
                type="button"
                onClick={handleActivateFromPrompt}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-deep-rose via-[#8A3659] to-deep-rose px-5 py-2.5 text-sm font-medium text-warm-cream shadow-[0_8px_22px_rgba(232,160,191,0.6)] transition hover:shadow-glow"
              >
                <span>Turn On the Music ❤️</span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom-right Floating Music Controller */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
        {/* Small floating activation button when autoplay is blocked after page reload */}
        <AnimatePresence>
          {blockedPrompt === 'reload' && !isPlaying && !audioError && (
            <motion.button
              key="music-reload-resume-btn"
              type="button"
              onClick={handleActivateFromPrompt}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.92 }}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
              whileTap={{ scale: 0.94 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-gradient-to-r from-deep-rose to-[#8A3659] px-4 py-2 text-xs font-medium text-warm-cream shadow-[0_10px_28px_rgba(232,160,191,0.65)]"
            >
              <Music className="h-3.5 w-3.5 text-champagne-gold" />
              <span>Turn On the Music ❤️</span>
            </motion.button>
          )}
        </AnimatePresence>

        {/* Expandable Volume Slider Popover */}
        <AnimatePresence>
          {showSlider && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.94 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-3 rounded-2xl border border-white/80 bg-warm-cream/95 px-4 py-2.5 shadow-[0_10px_30px_rgba(232,160,191,0.5)] backdrop-blur-md"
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
                onChange={handleSliderChange}
                aria-label="Music volume"
                className="h-1.5 w-24 cursor-pointer appearance-none rounded-full bg-blush-pink accent-deep-rose"
              />
              <span className="w-7 text-right text-xs font-medium text-deep-rose/80">
                {isMuted ? '0%' : `${Math.round(volume * 100)}%`}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Glassmorphic Controller Pill with Glowing Pink Shadow */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="flex items-center gap-1.5 rounded-full border border-white/85 bg-warm-cream/85 p-1.5 shadow-[0_12px_32px_rgba(232,160,191,0.55),0_0_24px_rgba(248,200,220,0.65)] backdrop-blur-md"
        >
          {/* Rotating Music Disc + Play/Pause + Status + Equalizer */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={handleTogglePlay}
            aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-blush-pink/85 to-pastel-lavender/80 px-2.5 py-1.5 text-xs font-medium text-deep-rose transition hover:from-blush-pink hover:to-pastel-lavender sm:px-3"
          >
            {/* Rotating disc */}
            <motion.span
              animate={
                isPlaying && !prefersReducedMotion
                  ? { rotate: 360 }
                  : { rotate: 0 }
              }
              transition={
                isPlaying && !prefersReducedMotion
                  ? { duration: 4.5, repeat: Infinity, ease: 'linear' }
                  : { duration: 0.3 }
              }
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-deep-rose/90 text-champagne-gold shadow-sm"
              aria-hidden="true"
            >
              <Disc3 className="h-4 w-4" />
            </motion.span>

            {/* Play / Pause Icon */}
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5 shrink-0" />
            ) : (
              <Play className="h-3.5 w-3.5 shrink-0 fill-current" />
            )}

            {/* Status label */}
            <span className="whitespace-nowrap text-[11px] sm:text-xs">
              {audioError
                ? 'Audio Unavailable'
                : isPlaying
                ? 'Now Playing ♫'
                : 'Music Paused'}
            </span>

            {/* Animated Equalizer while playing */}
            {isPlaying && !isMuted && (
              <span className="flex h-3.5 items-end gap-[2px] pl-0.5" aria-hidden="true">
                {[0, 1, 2, 3].map((barIdx) => (
                  <motion.span
                    key={barIdx}
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : {
                            scaleY: [0.35, 1, 0.45, 0.85, 0.35],
                          }
                    }
                    transition={{
                      duration: 0.9 + barIdx * 0.14,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: barIdx * 0.12,
                    }}
                    style={{ originY: 1 }}
                    className="h-3 w-[2.5px] rounded-full bg-deep-rose/80"
                  />
                ))}
              </span>
            )}
          </motion.button>

          {/* Mute / Unmute */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={handleToggleMute}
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
    </>
  );
});

export default MusicController;
