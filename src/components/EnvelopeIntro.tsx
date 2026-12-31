import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';
import { StoryConfig } from '../types';
import { soundEngine } from '../utils/audio';

interface EnvelopeIntroProps {
  story: StoryConfig;
  onEnter: () => void;
}

export const EnvelopeIntro: React.FC<EnvelopeIntroProps> = ({ story, onEnter }) => {
  // idle -> breaking -> open -> revealed
  const [stage, setStage] = useState<'idle' | 'breaking' | 'open'>('idle');
  const [burstSparks, setBurstSparks] = useState<{ id: number; angle: number; dist: number }[]>([]);

  const handleOpenSeal = () => {
    if (stage !== 'idle') return;
    soundEngine.playWaxChime();
    setStage('breaking');
    setBurstSparks(
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        angle: (i * 360) / 18,
        dist: 48 + Math.random() * 44,
      }))
    );
    window.setTimeout(() => {
      setStage('open');
    }, 360);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(6px)' }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-5 py-10"
    >
      {/* Subtle overhead candlelight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[580px] w-[580px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(240,122,168,0.22)_0%,rgba(145,78,210,0.14)_42%,rgba(242,207,145,0.08)_60%,transparent_75%)] blur-2xl"
      />

      {/* Top whispered epigraph */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: stage === 'open' ? 0.35 : 0.9, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15 }}
        className="mb-8 text-center sm:mb-10"
      >
        <p className="inline-flex items-center gap-2 font-sans text-[10px] tracking-[0.34em] text-[#e6c38d]/85 uppercase sm:text-[11px]">
          <Sparkles className="h-3 w-3" />
          <span>{story.meta.postmarkLabel}</span>
          <Sparkles className="h-3 w-3" />
        </p>
        <p className="mt-2 font-serif text-lg italic text-[#f5eee6]/80 sm:text-xl">
          {story.envelope.greeting}
        </p>
      </motion.div>

      {/* Tactile 3D Envelope Stage */}
      <div className="perspective-1200 relative flex w-full max-w-[390px] flex-col items-center sm:max-w-[440px]">
        <motion.div
          animate={
            stage === 'open'
              ? { y: 84, scale: 0.97 }
              : { y: [0, -5, 0], scale: 1 }
          }
          transition={
            stage === 'open'
              ? { duration: 0.95, ease: [0.22, 1, 0.36, 1] }
              : { duration: 5.2, repeat: Infinity, ease: 'easeInOut' }
          }
          className="relative aspect-[1.48/1] w-full"
        >
          {/* Envelope outer shadow */}
          <div className="absolute -inset-2 rounded-2xl bg-black/50 blur-2xl" />

          {/* Back panel (interior linen) */}
          <div className="absolute inset-0 overflow-hidden rounded-xl border border-[#c9a97c]/35 bg-[#e3d3bc] shadow-2xl">
            <div className="paper-texture absolute inset-0 opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#d8c4a8]/60 via-transparent to-[#bfa483]/40" />
          </div>

          {/* Rising Ivory Invitation Letter Card */}
          <motion.div
            initial={{ y: 0, opacity: 0.92 }}
            animate={
              stage === 'open'
                ? { y: -138, opacity: 1, scale: 1.03 }
                : { y: 0, opacity: 0.94, scale: 0.94 }
            }
            transition={{ duration: 1.05, delay: stage === 'open' ? 0.18 : 0, ease: [0.22, 1, 0.36, 1] }}
            className={`paper-texture absolute inset-x-4 bottom-3 top-3 flex flex-col items-center justify-between rounded-lg border border-[#b9935a]/45 px-5 py-5 text-center shadow-[0_20px_50px_rgba(0,0,0,0.45)] sm:px-7 sm:py-6 ${
              stage === 'open' ? 'z-30' : 'z-10'
            }`}
          >
            {/* Delicate gold inner hairline */}
            <div className="pointer-events-none absolute inset-2 rounded-md border border-[#b9935a]/30" />

            <div className="relative z-10 flex w-full items-center justify-between text-[9px] tracking-[0.26em] text-[#8b6a48] uppercase">
              <span>No. {story.meta.yearReviewed}</span>
              <span>{story.meta.monogram}</span>
            </div>

            <div className="relative z-10 my-auto py-2">
              <p className="font-serif text-[13px] italic text-[#6d4f4a] sm:text-sm">
                {story.envelope.recipientLine}
              </p>
              <h1 className="mt-1.5 font-serif text-[26px] font-semibold leading-[1.08] tracking-tight text-[#2a1d1f] sm:text-[32px]">
                {story.meta.siteTitle}
              </h1>
              <p className="mt-1 font-serif text-sm italic text-[#8b5e3c] sm:text-base">
                {story.meta.heroTagline}
              </p>
              <div className="mx-auto my-2.5 h-px w-16 bg-gradient-to-r from-transparent via-[#b9935a]/70 to-transparent" />
              <p className="mx-auto max-w-[260px] font-sans text-[11px] leading-relaxed text-[#5e4a4c]">
                {story.envelope.subLine}
              </p>
            </div>

            <AnimatePresence>
              {stage === 'open' && (
                <motion.button
                  type="button"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.65, duration: 0.5 }}
                  onClick={onEnter}
                  className="group relative z-20 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2c123d] via-[#511b4d] to-[#2c123d] px-5 py-2.5 font-sans text-[11px] font-medium tracking-[0.16em] text-[#fae7c3] uppercase shadow-lg transition hover:brightness-110 active:scale-[0.98]"
                >
                  <span>{story.envelope.openButtonLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Envelope Front Side Flaps (Left, Right, Bottom) */}
          <svg
            viewBox="0 0 400 270"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full rounded-xl"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="envLeft" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#efe4d2" />
                <stop offset="100%" stopColor="#dfd0b8" />
              </linearGradient>
              <linearGradient id="envRight" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ece0cd" />
                <stop offset="100%" stopColor="#d9c8ae" />
              </linearGradient>
              <linearGradient id="envBottom" x1="0.5" y1="0" x2="0.5" y2="1">
                <stop offset="0%" stopColor="#f4ebdd" />
                <stop offset="100%" stopColor="#e2d2ba" />
              </linearGradient>
            </defs>
            <polygon points="0,0 205,142 0,270" fill="url(#envLeft)" stroke="#c7aa82" strokeWidth="0.6" />
            <polygon points="400,0 195,142 400,270" fill="url(#envRight)" stroke="#c7aa82" strokeWidth="0.6" />
            <polygon points="0,270 200,126 400,270" fill="url(#envBottom)" stroke="#c4a67d" strokeWidth="0.8" />
          </svg>

          {/* Envelope Top Triangular Flap (rotates open in 3D!) */}
          <motion.div
            initial={{ rotateX: 0 }}
            animate={{ rotateX: stage === 'open' ? 178 : 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
            className={`absolute inset-x-0 top-0 h-[56%] ${stage === 'open' ? 'z-0' : 'z-30'}`}
          >
            <svg viewBox="0 0 400 155" className="h-full w-full drop-shadow-[0_6px_12px_rgba(32,16,12,0.22)]" preserveAspectRatio="none">
              <defs>
                <linearGradient id="envFlap" x1="0.5" y1="0" x2="0.5" y2="1">
                  <stop offset="0%" stopColor="#faf3e8" />
                  <stop offset="100%" stopColor="#e8d8c0" />
                </linearGradient>
              </defs>
              <polygon
                points="0,0 400,0 200,148"
                fill="url(#envFlap)"
                stroke="#c7a97e"
                strokeWidth="0.9"
              />
              {/* Delicate gold foil V trim */}
              <polyline
                points="28,12 200,132 372,12"
                fill="none"
                stroke="#b9935a"
                strokeOpacity="0.4"
                strokeWidth="1"
              />
            </svg>
          </motion.div>

          {/* Interactive Pressed Crimson Wax Seal */}
          <AnimatePresence>
            {stage !== 'open' && (
              <motion.button
                type="button"
                aria-label="Break wax seal and open envelope"
                onClick={handleOpenSeal}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={
                  stage === 'breaking'
                    ? { scale: 1.24, opacity: 0, rotate: -12 }
                    : { scale: [1, 1.045, 1], opacity: 1 }
                }
                exit={{ scale: 1.3, opacity: 0 }}
                transition={
                  stage === 'breaking'
                    ? { duration: 0.38 }
                    : { scale: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }, opacity: { duration: 0.5 } }
                }
                className="wax-seal-shadow absolute left-1/2 top-[51%] z-40 flex h-[76px] w-[76px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-[#f7bdd4]/55 bg-[radial-gradient(circle_at_35%_30%,#e46499_0%,#a82e68_56%,#5a1239_100%)] text-[#fff0f6] transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#f2cf91]/60 sm:h-[84px] sm:w-[84px]"
              >
                <div className="flex h-[60px] w-[60px] flex-col items-center justify-center rounded-full border border-[#e6c38d]/45 sm:h-[66px] sm:w-[66px]">
                  <Heart className="h-3.5 w-3.5 fill-[#e6c38d]/90 text-[#e6c38d]" />
                  <span className="mt-0.5 font-serif text-[13px] font-semibold tracking-[0.06em] text-[#fae9cf]">
                    {story.meta.monogram}
                  </span>
                </div>
              </motion.button>
            )}
          </AnimatePresence>

          {/* Golden Dust Burst when Seal Breaks */}
          {burstSparks.map((spark) => {
            const rad = (spark.angle * Math.PI) / 180;
            return (
              <motion.span
                key={spark.id}
                aria-hidden="true"
                initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                animate={{
                  opacity: 0,
                  x: Math.cos(rad) * spark.dist,
                  y: Math.sin(rad) * spark.dist,
                  scale: 0.2,
                }}
                transition={{ duration: 0.75, ease: 'easeOut' }}
                className="pointer-events-none absolute left-1/2 top-[51%] z-50 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f5dcb0]"
              />
            );
          })}
        </motion.div>

        {/* Below-envelope subtle prompt */}
        <motion.div
          animate={{ opacity: stage === 'idle' ? 1 : 0, y: stage === 'idle' ? 0 : 12 }}
          transition={{ duration: 0.45 }}
          className="mt-10 text-center"
        >
          <p className="font-sans text-[11px] tracking-[0.26em] text-[#e6c38d]/80 uppercase">
            {story.envelope.sealPrompt}
          </p>
          <button
            type="button"
            onClick={handleOpenSeal}
            className="mt-3 text-xs text-[#f5eee6]/55 underline decoration-[#e6c38d]/35 underline-offset-4 transition hover:text-[#f5eee6]"
          >
            Open quietly without sound
          </button>
        </motion.div>

        {/* Post-open gentle extra space / fallback action */}
        <AnimatePresence>
          {stage === 'open' && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: 1.05 }}
              className="mt-28 font-serif text-sm italic text-[#e6c38d]/80"
            >
              Sealed with love by {story.meta.yourName} · Best experienced with sound on
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
