import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Disc3,
  Download,
  Heart,
  Pause,
  Play,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { StoryConfig } from '../types';
import { getRelationshipDuration } from '../utils/istTime';
import { downloadWrappedPoster } from '../utils/canvasExports';

interface WrappedSectionProps {
  story: StoryConfig;
  favoriteCount: number;
}

const SLIDE_COUNT = 7;
const SLIDE_DURATION_MS = 6500;

export const WrappedSection: React.FC<WrappedSectionProps> = ({ story, favoriteCount }) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [downloaded, setDownloaded] = useState(false);
  const [duration, setDuration] = useState(() =>
    getRelationshipDuration(story.meta.relationshipStartDate)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setDuration(getRelationshipDuration(story.meta.relationshipStartDate));
    }, 1000);
    return () => window.clearInterval(id);
  }, [story.meta.relationshipStartDate]);

  useEffect(() => {
    if (!isPlaying) return;
    const step = 100;
    const id = window.setInterval(() => {
      setElapsedMs((prev) => {
        if (prev + step >= SLIDE_DURATION_MS) {
          setSlideIndex((curr) => (curr + 1) % SLIDE_COUNT);
          return 0;
        }
        return prev + step;
      });
    }, step);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  const goTo = (next: number) => {
    setSlideIndex((next + SLIDE_COUNT) % SLIDE_COUNT);
    setElapsedMs(0);
  };

  const spotlightMemory = useMemo(
    () =>
      story.memories.find((m) => m.id === story.wrapped.spotlightMonthId) ||
      story.memories[Math.min(5, story.memories.length - 1)],
    [story.memories, story.wrapped.spotlightMonthId]
  );

  const handleDownload = () => {
    downloadWrappedPoster(story, duration.days);
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 3000);
  };

  const slideBgGradients = [
    'from-[#26103b] via-[#3e1646] to-[#170926]',
    'from-[#1d0f36] via-[#35174d] to-[#150824]',
    'from-[#36133a] via-[#4f1d45] to-[#1a0a28]',
    'from-[#231240] via-[#471d56] to-[#1b0b2d]',
    'from-[#201033] via-[#3d1c48] to-[#140822]',
    'from-[#3b133d] via-[#541d46] to-[#1a0b28]',
    'from-[#2d133c] via-[#4b2342] to-[#170a24]',
  ];

  const renderSlide = () => {
    switch (slideIndex) {
      case 0:
        return (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#f2cf91]/35 bg-[#f07aa8]/15 px-3.5 py-1 text-[10px] tracking-[0.28em] text-[#fae7c3] uppercase">
              <Sparkles className="h-3 w-3 text-[#f07aa8]" />
              <span>{story.meta.yearReviewed} Edition</span>
            </span>
            <h3 className="mt-5 font-serif text-4xl font-medium leading-[1.02] text-[#fff6fa] sm:text-5xl">
              {story.wrapped.headline}
            </h3>
            <p className="mt-3 max-w-xs font-serif text-lg italic text-[#f7bdd4] sm:text-xl">
              {story.wrapped.introLine}
            </p>
            <div className="mt-6 flex items-center gap-2 text-xs tracking-[0.2em] text-[#f2cf91] uppercase">
              <span>{story.meta.yourName}</span>
              <Heart className="h-3.5 w-3.5 fill-[#f07aa8] text-[#f07aa8]" />
              <span>{story.meta.partnerName}</span>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <p className="font-sans text-[10px] tracking-[0.3em] text-[#f2cf91] uppercase">
              Time Spent Being Ours
            </p>
            <p className="tabular-nums mt-3 font-serif text-6xl font-semibold leading-none text-[#fff6fa] sm:text-7xl">
              {duration.days.toLocaleString()}
            </p>
            <p className="mt-2 font-serif text-2xl italic text-[#f7bdd4]">days together</p>

            <div className="mt-6 grid w-full max-w-xs grid-cols-2 gap-3">
              <div className="rounded-2xl border border-[#f2cf91]/22 bg-white/[0.05] p-3">
                <p className="tabular-nums font-serif text-2xl font-semibold text-[#fae7c3]">
                  {duration.hours.toLocaleString()}
                </p>
                <p className="mt-0.5 font-sans text-[9px] tracking-[0.2em] text-[#f7bdd4]/70 uppercase">
                  Hours
                </p>
              </div>
              <div className="rounded-2xl border border-[#f07aa8]/25 bg-white/[0.05] p-3">
                <p className="tabular-nums font-serif text-2xl font-semibold text-[#f07aa8]">
                  {duration.minutes.toLocaleString()}
                </p>
                <p className="mt-0.5 font-sans text-[9px] tracking-[0.2em] text-[#f7bdd4]/70 uppercase">
                  Minutes
                </p>
              </div>
            </div>
            <p className="mt-5 font-sans text-xs text-[#fbf3f7]/65">
              {favoriteCount > 0
                ? `Plus ${favoriteCount} memories saved to your heart.`
                : 'And every single minute still feels like magic.'}
            </p>
          </div>
        );

      case 2:
        return (
          <div className="flex h-full flex-col justify-center">
            <p className="text-center font-sans text-[10px] tracking-[0.3em] text-[#f2cf91] uppercase">
              By The Numbers
            </p>
            <h3 className="mt-1.5 text-center font-serif text-2xl text-[#fff6fa] sm:text-3xl">
              Our Year in Little Milestones
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {story.wrapped.stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="rounded-2xl border border-[#f2cf91]/20 bg-white/[0.05] p-2.5 text-center"
                >
                  <p className="tabular-nums font-serif text-2xl font-semibold text-[#fae7c3] sm:text-3xl">
                    {stat.value}
                    <span className="text-[#f07aa8]">{stat.suffix || ''}</span>
                  </p>
                  <p className="mt-0.5 font-sans text-[10px] font-medium text-[#fff6fa]">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <p className="font-sans text-[10px] tracking-[0.3em] text-[#f2cf91] uppercase">
              Our 2026 Love Aura
            </p>
            <div className="relative my-5 flex h-36 w-36 items-center justify-center">
              <div className="absolute inset-0 animate-pulse rounded-full bg-[radial-gradient(circle,rgba(240,122,168,0.6)_0%,rgba(162,92,235,0.4)_48%,rgba(242,207,145,0.22)_74%,transparent_100%)] blur-lg" />
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#fae7c3]/45 bg-gradient-to-br from-[#f07aa8]/40 via-[#9b59d0]/30 to-[#f2cf91]/25 backdrop-blur-md">
                <Sparkles className="h-8 w-8 text-[#fff3fa]" />
              </div>
            </div>
            <h3 className="font-serif text-3xl italic text-[#fff6fa]">
              {story.wrapped.auraTitle}
            </h3>
            <p className="mt-2.5 max-w-xs font-sans text-xs leading-relaxed text-[#fbf3f7]/78">
              {story.wrapped.auraDescription}
            </p>
          </div>
        );

      case 4:
        return (
          <div className="flex h-full flex-col justify-center">
            <div className="flex flex-col items-center text-center">
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[#f2cf91]/45 bg-[radial-gradient(circle,#4a1e54_0%,#190b28_50%,#0f0719_100%)] shadow-[0_0_32px_rgba(240,122,168,0.28)] animate-spin-slow">
                <Disc3 className="h-10 w-10 text-[#f2cf91]/70" />
                <span className="absolute h-5 w-5 rounded-full border border-[#fae7c3]/50 bg-[#e05692]" />
              </div>
              <p className="mt-3 font-sans text-[10px] tracking-[0.28em] text-[#f2cf91] uppercase">
                Soundtrack of {story.meta.yearReviewed}
              </p>
              <h3 className="mt-1 font-serif text-2xl text-[#fff6fa]">Songs That Sound Like Us</h3>
            </div>

            <div className="mt-4 space-y-2">
              {story.wrapped.songs.map((song, i) => (
                <div
                  key={song.title}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-3.5 py-2.5"
                >
                  <span className="font-serif text-lg italic text-[#f07aa8]">0{i + 1}</span>
                  <div className="min-w-0 flex-1 text-left">
                    <p className="truncate font-sans text-xs font-medium text-[#fff6fa]">
                      {song.title}
                    </p>
                    <p className="truncate text-[10px] text-[#f7bdd4]/65">
                      {song.artist} · {song.memoryTag}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 5:
        return (
          <div className="flex h-full flex-col justify-center">
            <div className="text-center">
              <p className="font-sans text-[10px] tracking-[0.28em] text-[#f2cf91] uppercase">
                Core Memory & Awards
              </p>
              <h3 className="mt-1 font-serif text-2xl text-[#fff6fa]">
                {story.wrapped.spotlightHeadline}
              </h3>
              <p className="mt-1 font-serif text-base italic text-[#f7bdd4]">
                {spotlightMemory.month} — “{spotlightMemory.title}”
              </p>
            </div>

            <div className="mt-4 space-y-2">
              {story.wrapped.superlatives.map((award) => (
                <div
                  key={award.title}
                  className="flex items-start gap-2.5 rounded-2xl border border-[#f2cf91]/25 bg-[#f07aa8]/[0.08] p-3"
                >
                  <Trophy className="mt-0.5 h-4 w-4 shrink-0 text-[#f2cf91]" />
                  <div>
                    <p className="text-[9px] tracking-[0.2em] text-[#f2cf91]/85 uppercase">
                      {award.badge} · {award.winner}
                    </p>
                    <p className="font-serif text-base text-[#fff6fa]">{award.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <p className="font-sans text-[10px] tracking-[0.32em] text-[#f2cf91] uppercase">
              Final Keepsake Card
            </p>
            <blockquote className="mt-4 max-w-xs font-serif text-2xl italic leading-snug text-[#fff6fa]">
              “{story.wrapped.closingQuote}”
            </blockquote>
            <div className="my-5 h-px w-16 bg-gradient-to-r from-transparent via-[#f07aa8]/70 to-transparent" />
            <p className="font-sans text-[11px] tracking-[0.2em] text-[#fae7c3] uppercase">
              {story.meta.yearReviewed} → {story.meta.nextYear} · Always Us
            </p>

            <button
              type="button"
              onClick={handleDownload}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#f07aa8] to-[#f2cf91] px-5 py-2.5 font-sans text-xs font-semibold tracking-[0.12em] text-[#210929] uppercase shadow-lg transition hover:brightness-105"
            >
              <Download className="h-4 w-4" />
              <span>{downloaded ? 'Poster Saved!' : 'Save Poster PNG'}</span>
            </button>
          </div>
        );
    }
  };

  return (
    <div className="mx-auto flex h-full w-full max-w-4xl flex-col items-center justify-center overflow-y-auto px-4 py-3 no-scrollbar">
      <div className="mx-auto w-full max-w-[400px] sm:max-w-[420px]">
        <div
          className={`relative h-[min(560px,68svh)] w-full overflow-hidden rounded-[30px] border border-[#f2cf91]/30 bg-gradient-to-b shadow-[0_28px_80px_rgba(6,2,16,0.75)] transition-colors duration-700 ${slideBgGradients[slideIndex]}`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(240,122,168,0.28)_0%,transparent_70%)] blur-2xl"
          />

          {/* Top Segmented Story Progress Bars */}
          <div className="relative z-20 flex items-center gap-1.5 px-5 pt-4">
            {Array.from({ length: SLIDE_COUNT }).map((_, i) => {
              const fillPct =
                i < slideIndex
                  ? 100
                  : i === slideIndex
                    ? isPlaying
                      ? Math.min(100, (elapsedMs / SLIDE_DURATION_MS) * 100)
                      : 100
                    : 0;
              return (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to Wrapped card ${i + 1}`}
                  onClick={() => goTo(i)}
                  className="h-1 flex-1 overflow-hidden rounded-full bg-white/15"
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#f07aa8] to-[#fae7c3]"
                    style={{ width: `${fillPct}%` }}
                  />
                </button>
              );
            })}
          </div>

          <div className="relative z-20 flex items-center justify-between px-5 pt-2.5 text-[10px] tracking-[0.2em] text-[#fae7c3]/75 uppercase">
            <span>Our {story.meta.yearReviewed} Wrapped</span>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/25 px-2.5 py-1 text-[10px] text-[#fae7c3]"
            >
              {isPlaying ? <Pause className="h-2.5 w-2.5" /> : <Play className="h-2.5 w-2.5" />}
              <span>{isPlaying ? 'Pause' : 'Auto'}</span>
            </button>
          </div>

          <button
            type="button"
            aria-label="Previous Wrapped card"
            onClick={() => goTo(slideIndex - 1)}
            className="absolute bottom-10 left-0 top-14 z-10 w-[18%]"
          />
          <button
            type="button"
            aria-label="Next Wrapped card"
            onClick={() => goTo(slideIndex + 1)}
            className="absolute bottom-10 right-0 top-14 z-10 w-[18%]"
          />

          <div className="relative z-10 h-[calc(100%-78px)] px-6 py-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={slideIndex}
                initial={{ opacity: 0, x: 16, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -16, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="relative z-20 h-full"
              >
                {renderSlide()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between px-2">
          <button
            type="button"
            onClick={() => goTo(slideIndex - 1)}
            className="glass-card inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[11px] text-[#fae7c3]"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Prev card</span>
          </button>

          <span className="text-[10px] tracking-[0.2em] text-[#f7bdd4]/70 uppercase">
            Card {slideIndex + 1} / {SLIDE_COUNT}
          </span>

          <button
            type="button"
            onClick={() => goTo(slideIndex + 1)}
            className="glass-card inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[11px] text-[#fae7c3]"
          >
            <span>Next card</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
