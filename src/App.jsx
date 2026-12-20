import React, { useCallback, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { AUDIO_CONFIG, FOOTER_CONTENT, GALLERY_CONTENT } from './data/birthdayContent';
import useReducedMotion from './hooks/useReducedMotion';
import IntroScreen from './components/IntroScreen';
import BirthdayReveal from './components/BirthdayReveal';
import FairyLights from './components/FairyLights';
import FloatingBalloons from './components/FloatingBalloons';
import FloatingParticles from './components/FloatingParticles';
import PhotoGallery from './components/PhotoGallery';
import PhotoLightbox from './components/PhotoLightbox';
import PersonalLetter from './components/PersonalLetter';
import PoetryCards from './components/PoetryCards';
import BirthdayCake from './components/BirthdayCake';
import SecretEnvelope from './components/SecretEnvelope';
import MusicController, { soundEffects } from './components/MusicController';

function BackgroundParallax({ isWarmMode }) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const ySlow = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const yFast = useTransform(scrollYProgress, [0, 1], ['0%', '-16%']);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-1000"
      style={{
        background: isWarmMode
          ? 'linear-gradient(180deg, #FFF0F5 0%, #FFF7ED 36%, #FBE4EE 72%, #FFF0F5 100%)'
          : 'linear-gradient(180deg, #FFF0F5 0%, #FFF7ED 32%, #FCE8F1 68%, #F8EAFB 100%)',
      }}
    >
      {/* Parallax bokeh orbs */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: ySlow }}
        className="absolute -left-24 top-[14%] h-80 w-80 rounded-full bg-blush-pink/35 blur-3xl"
      />
      <motion.div
        style={prefersReducedMotion ? undefined : { y: yFast }}
        className="absolute -right-24 top-[42%] h-96 w-96 rounded-full bg-pastel-lavender/35 blur-3xl"
      />
      <motion.div
        style={prefersReducedMotion ? undefined : { y: ySlow }}
        className="absolute left-[18%] top-[74%] h-80 w-80 rounded-full bg-champagne-gold/25 blur-3xl"
      />
    </div>
  );
}

export function App() {
  const prefersReducedMotion = useReducedMotion();
  const [hasOpenedSurprise, setHasOpenedSurprise] = useState(false);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null);
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);

  // Audio state (attempts autoplay on load, unlocks seamlessly on first interaction if browser blocks)
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(AUDIO_CONFIG.defaultVolume);
  const [hasUserPausedMusic, setHasUserPausedMusic] = useState(false);

  const handleOpenSurprise = useCallback(() => {
    soundEffects.playSparkle(isMuted);
    if (!hasUserPausedMusic && !isMuted) {
      setIsPlaying(true);
    }
    setHasOpenedSurprise(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [isMuted, hasUserPausedMusic]);

  const handleContinueFromReveal = useCallback(() => {
    soundEffects.playSparkle(isMuted);
    const galleryEl = document.getElementById('gallery');
    if (galleryEl) {
      galleryEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  }, [isMuted, prefersReducedMotion]);

  const handleSelectPhoto = useCallback(
    (index) => {
      soundEffects.playSparkle(isMuted);
      setSelectedPhotoIndex(index);
    },
    [isMuted]
  );

  const handleBlowCandles = useCallback(() => {
    soundEffects.playCandleBlow(isMuted);
  }, [isMuted]);

  const handleEnvelopeChange = useCallback(
    (nextOpen) => {
      if (nextOpen) {
        soundEffects.playEnvelopeOpen(isMuted);
      }
      setIsEnvelopeOpen(nextOpen);
    },
    [isMuted]
  );

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      const next = !prev;
      setHasUserPausedMusic(!next);
      return next;
    });
  }, []);

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const handleVolumeChange = useCallback((nextVolume) => {
    setVolume(nextVolume);
    if (nextVolume > 0) {
      setIsMuted(false);
    }
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-hidden text-deep-rose">
        <AnimatePresence mode="wait">
          {!hasOpenedSurprise ? (
            <IntroScreen key="intro" onOpen={handleOpenSurprise} />
          ) : (
            <motion.main
              key="birthday-experience"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full"
            >
              {/* Atmospheric Parallax, Lights, Balloons & Particles */}
              <BackgroundParallax isWarmMode={isEnvelopeOpen} />
              <FairyLights variant="fixed" density="normal" />
              <FloatingBalloons count={10} mode="celebration" zIndex="z-0" />
              <FloatingParticles density="normal" showHearts zIndex="z-0" />

              {/* Chapter 1: Grand Birthday Reveal */}
              <BirthdayReveal onContinue={handleContinueFromReveal} />

              {/* Chapter 2: Personal Polaroid Gallery */}
              <PhotoGallery onSelectPhoto={handleSelectPhoto} />

              {/* Chapter 3: Personal Letter */}
              <PersonalLetter />

              {/* Chapter 4: Flirty Poetry */}
              <PoetryCards />

              {/* Chapter 5: Interactive Birthday Cake */}
              <BirthdayCake onBlowCandles={handleBlowCandles} />

              {/* Chapter 6: Secret 3D Envelope */}
              <SecretEnvelope onOpenChange={handleEnvelopeChange} />

              {/* Gentle Closing Footer */}
              <footer className="relative z-10 pb-24 pt-6 text-center sm:pb-14">
                <p className="font-script text-2xl text-deep-rose/80">
                  {FOOTER_CONTENT.note}
                </p>
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-blush-pink bg-warm-cream/85 px-4 py-2 text-xs font-medium text-deep-rose/80 shadow-sm backdrop-blur-sm transition hover:bg-white hover:text-deep-rose"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                  <span>{FOOTER_CONTENT.backToTop}</span>
                </button>
              </footer>
            </motion.main>
          )}
        </AnimatePresence>

        {/* Fullscreen Photo Lightbox */}
        <PhotoLightbox
          photos={GALLERY_CONTENT.photos}
          selectedIndex={selectedPhotoIndex}
          onClose={() => setSelectedPhotoIndex(null)}
          onSelectIndex={setSelectedPhotoIndex}
        />

        {/* Background Music & SFX Controller */}
        <MusicController
          isPlaying={isPlaying}
          isMuted={isMuted}
          volume={volume}
          onTogglePlay={handleTogglePlay}
          onToggleMute={handleToggleMute}
          onVolumeChange={handleVolumeChange}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
