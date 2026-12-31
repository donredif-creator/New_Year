import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Grid2x2,
  Heart,
  MailOpen,
  SlidersHorizontal,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';

export interface SlideDefinition {
  id: string;
  label: string;
  shortLabel: string;
  group: 'Intro' | 'Memories' | 'Chapters' | 'Finale';
  subtitle?: string;
}

interface SlideshowShellProps {
  slides: SlideDefinition[];
  currentIndex: number;
  onGoTo: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
  musicPlaying: boolean;
  onToggleMusic: () => void;
  onReplayEnvelope: () => void;
  enableEditor: boolean;
  onOpenEditor: () => void;
  favoriteCount: number;
  coupleMonogram: string;
  nextLabel?: string;
  hideBottomNext?: boolean;
  children: React.ReactNode;
}

export const SlideshowShell: React.FC<SlideshowShellProps> = ({
  slides,
  currentIndex,
  onGoTo,
  onPrev,
  onNext,
  musicPlaying,
  onToggleMusic,
  onReplayEnvelope,
  enableEditor,
  onOpenEditor,
  favoriteCount,
  coupleMonogram,
  nextLabel = 'Next',
  hideBottomNext = false,
  children,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const current = slides[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === slides.length - 1;
  const progressPct = ((currentIndex + 1) / Math.max(1, slides.length)) * 100;

  return (
    <div className="relative z-10 flex h-[100svh] w-full flex-col overflow-hidden">
      {/* Persistent Top Header & Segmented Progress Bar */}
      <header className="pt-safe shrink-0 px-3 pt-2.5 sm:px-6 sm:pt-3.5">
        <div className="mx-auto max-w-6xl">
          {/* Sleek Continuous + Segmented Progress Line */}
          <div className="flex items-center gap-1">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Jump to slide ${idx + 1}: ${s.label}`}
                onClick={() => onGoTo(idx)}
                className="h-1 flex-1 overflow-hidden rounded-full bg-white/12 transition hover:bg-white/25"
              >
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    idx < currentIndex
                      ? 'w-full bg-[#f07aa8]'
                      : idx === currentIndex
                        ? 'w-full bg-gradient-to-r from-[#f07aa8] via-[#f2cf91] to-[#fae7c3]'
                        : 'w-0'
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="mt-2.5 flex items-center justify-between gap-2">
            {/* Left: Monogram / Replay Envelope */}
            <button
              type="button"
              onClick={onReplayEnvelope}
              title="Replay animated envelope"
              className="glass-card inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] text-[#fae7c3] transition hover:border-[#f07aa8]/55"
            >
              <MailOpen className="h-3.5 w-3.5 text-[#f07aa8]" />
              <span className="font-serif text-xs font-semibold tracking-[0.12em]">
                {coupleMonogram}
              </span>
            </button>

            {/* Center: Current Chapter Title */}
            <div className="min-w-0 truncate text-center">
              <p className="truncate font-sans text-[10px] tracking-[0.24em] text-[#f2cf91]/90 uppercase sm:text-[11px]">
                {current?.label}
              </p>
              <p className="text-[10px] text-[#f7bdd4]/60">
                {currentIndex + 1} / {slides.length}
                {current?.subtitle ? ` · ${current.subtitle}` : ''}
              </p>
            </div>

            {/* Right: Sound & Optional Customize */}
            <div className="flex shrink-0 items-center gap-1.5">
              {favoriteCount > 0 && (
                <div className="glass-card hidden items-center gap-1 rounded-full px-2.5 py-1.5 text-[10px] text-[#f7bdd4] md:inline-flex">
                  <Heart className="h-3 w-3 fill-[#f07aa8] text-[#f07aa8]" />
                  <span>{favoriteCount}</span>
                </div>
              )}

              <button
                type="button"
                onClick={onToggleMusic}
                aria-label={musicPlaying ? 'Mute ambient music' : 'Play ambient music'}
                className="glass-card inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] text-[#fae7c3] transition hover:border-[#f07aa8]/55 sm:px-3"
              >
                {musicPlaying ? (
                  <>
                    <Volume2 className="h-3.5 w-3.5 text-[#f2cf91]" />
                    <span className="flex h-2.5 items-end gap-[2px]">
                      <span className="h-1.5 w-[2px] animate-pulse rounded-full bg-[#f07aa8]" />
                      <span className="h-2.5 w-[2px] animate-pulse rounded-full bg-[#f2cf91] [animation-delay:150ms]" />
                    </span>
                  </>
                ) : (
                  <VolumeX className="h-3.5 w-3.5 text-[#fbf3f7]/65" />
                )}
              </button>

              {enableEditor && (
                <button
                  type="button"
                  onClick={onOpenEditor}
                  aria-label="Customize story"
                  className="glass-card inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] text-[#fae7c3] transition hover:border-[#f07aa8]/55"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[#f2cf91]" />
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Full-Screen Slide Stage */}
      <div className="relative flex-1 overflow-hidden">{children}</div>

      {/* Persistent Bottom Click-Through Control Bar */}
      <footer className="pb-safe shrink-0 px-3 pt-2 sm:px-6 sm:pb-4">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={onPrev}
            disabled={isFirst}
            className={`glass-card inline-flex min-w-[92px] items-center justify-center gap-1 rounded-full px-4 py-2.5 font-sans text-xs font-medium tracking-[0.08em] transition sm:min-w-[116px] sm:py-3 ${
              isFirst
                ? 'cursor-not-allowed opacity-35'
                : 'text-[#fae7c3] hover:border-[#f07aa8]/50 active:scale-[0.97]'
            }`}
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Back</span>
          </button>

          {/* Chapter Index Trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="glass-card inline-flex items-center gap-1.5 rounded-full px-3.5 py-2.5 text-[11px] tracking-[0.14em] text-[#f7bdd4] uppercase transition hover:border-[#f2cf91]/45 sm:px-5 sm:py-3"
          >
            <Grid2x2 className="h-3.5 w-3.5 text-[#f2cf91]" />
            <span className="hidden sm:inline">Chapters</span>
            <span className="tabular-nums text-[10px] text-[#fae7c3]/80">
              {Math.round(progressPct)}%
            </span>
          </button>

          {!isLast && !hideBottomNext ? (
            <button
              type="button"
              onClick={onNext}
              className="group inline-flex min-w-[112px] items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#f07aa8] via-[#f29eb9] to-[#f2cf91] px-5 py-2.5 font-sans text-xs font-semibold tracking-[0.1em] text-[#210a28] uppercase shadow-[0_8px_28px_rgba(240,122,168,0.35)] transition hover:brightness-105 active:scale-[0.97] sm:min-w-[140px] sm:py-3"
            >
              <span>{nextLabel}</span>
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onGoTo(0)}
              className="glass-card inline-flex min-w-[112px] items-center justify-center gap-1.5 rounded-full border-[#f2cf91]/40 px-4 py-2.5 font-sans text-xs font-medium tracking-[0.08em] text-[#fae7c3] transition hover:border-[#f07aa8]/55 sm:min-w-[140px] sm:py-3"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#f07aa8]" />
              <span>{isLast ? 'Start Over' : 'Next'}</span>
            </button>
          )}
        </div>
      </footer>

      {/* Chapter Index Overlay Sheet */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#090410]/80 p-3 backdrop-blur-md sm:items-center sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card max-h-[82svh] w-full max-w-xl overflow-y-auto rounded-[28px] p-5 sm:p-6"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                <div>
                  <p className="font-sans text-[10px] tracking-[0.28em] text-[#f2cf91] uppercase">
                    Jump Anywhere
                  </p>
                  <h3 className="font-serif text-2xl text-[#fbf3f7]">Our 2026 Story Chapters</h3>
                </div>
                <button
                  type="button"
                  aria-label="Close chapters"
                  onClick={() => setMenuOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[#fbf3f7]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {(['Intro', 'Memories', 'Chapters', 'Finale'] as const).map((group) => {
                const groupItems = slides
                  .map((s, idx) => ({ ...s, idx }))
                  .filter((s) => s.group === group);
                if (groupItems.length === 0) return null;
                return (
                  <div key={group} className="mt-4">
                    <p className="mb-2 font-sans text-[10px] tracking-[0.24em] text-[#f7bdd4]/70 uppercase">
                      {group}
                    </p>
                    <div
                      className={`grid gap-2 ${
                        group === 'Memories' ? 'grid-cols-3 sm:grid-cols-4' : 'grid-cols-2'
                      }`}
                    >
                      {groupItems.map((item) => {
                        const active = item.idx === currentIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              onGoTo(item.idx);
                              setMenuOpen(false);
                            }}
                            className={`rounded-xl border px-3 py-2.5 text-left transition ${
                              active
                                ? 'border-[#f07aa8]/70 bg-gradient-to-br from-[#f07aa8]/25 to-[#f2cf91]/18 text-[#fff5fa]'
                                : 'border-white/10 bg-white/[0.03] text-[#fbf3f7]/75 hover:border-[#f2cf91]/40'
                            }`}
                          >
                            <p className="font-sans text-[9px] tracking-[0.2em] text-[#f2cf91]/80 uppercase">
                              {String(item.idx + 1).padStart(2, '0')}
                            </p>
                            <p className="mt-0.5 truncate font-serif text-base">{item.shortLabel}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
