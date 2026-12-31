import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';
import { StoryConfig } from '../types';
import { getRelationshipDuration, pad2 } from '../utils/istTime';

interface HeroSectionProps {
  story: StoryConfig;
  onStart: () => void;
  onJumpWrapped: () => void;
  onJumpFinale: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  story,
  onStart,
  onJumpWrapped,
  onJumpFinale,
}) => {
  const [duration, setDuration] = useState(() =>
    getRelationshipDuration(story.meta.relationshipStartDate)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setDuration(getRelationshipDuration(story.meta.relationshipStartDate));
    }, 1000);
    return () => window.clearInterval(id);
  }, [story.meta.relationshipStartDate]);

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-y-auto px-5 py-6 text-center no-scrollbar sm:px-8">
      {/* Dreamy rose-purple-gold radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(240,122,168,0.22)_0%,rgba(145,78,210,0.16)_40%,rgba(242,207,145,0.08)_60%,transparent_75%)] blur-2xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-3xl"
      >
        <p className="inline-flex items-center gap-2 rounded-full border border-[#f07aa8]/35 bg-[#231036]/75 px-4 py-1.5 font-sans text-[10px] tracking-[0.3em] text-[#fae7c3] uppercase backdrop-blur-md sm:text-[11px]">
          <Sparkles className="h-3 w-3 text-[#f07aa8]" />
          <span>{story.meta.cityLabel}</span>
        </p>

        <h1 className="mt-5 font-serif text-[clamp(3rem,10vw,6rem)] font-medium leading-[0.95] tracking-tight">
          <span className="text-gold-gradient">{story.meta.siteTitle}</span>
        </h1>

        <p className="mt-3 font-serif text-xl italic text-[#f7bdd4] sm:text-3xl">
          — {story.meta.heroTagline} —
        </p>

        <div className="mx-auto my-5 flex items-center justify-center gap-3 sm:my-6">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#f07aa8]/70 sm:w-20" />
          <span className="inline-flex items-center gap-2 font-serif text-lg tracking-[0.06em] text-[#fae7c3]">
            {story.meta.yourName}
            <Heart className="h-3.5 w-3.5 fill-[#f07aa8] text-[#f07aa8]" />
            {story.meta.partnerName}
          </span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#f07aa8]/70 sm:w-20" />
        </div>

        {/* Live Elapsed Love Counter */}
        <div className="glass-card mx-auto inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-2xl px-5 py-3 sm:gap-x-7 sm:px-7 sm:py-3.5">
          <div className="text-center">
            <p className="tabular-nums font-serif text-2xl font-semibold text-[#fae7c3] sm:text-3xl">
              {duration.days}
            </p>
            <p className="font-sans text-[9px] tracking-[0.22em] text-[#f7bdd4]/70 uppercase">
              Days
            </p>
          </div>
          <span className="h-7 w-px bg-[#f2cf91]/25" />
          <div className="text-center">
            <p className="tabular-nums font-serif text-2xl font-semibold text-[#fae7c3] sm:text-3xl">
              {pad2(duration.remHours)}
            </p>
            <p className="font-sans text-[9px] tracking-[0.22em] text-[#f7bdd4]/70 uppercase">
              Hours
            </p>
          </div>
          <span className="h-7 w-px bg-[#f2cf91]/25" />
          <div className="text-center">
            <p className="tabular-nums font-serif text-2xl font-semibold text-[#fae7c3] sm:text-3xl">
              {pad2(duration.remMinutes)}
            </p>
            <p className="font-sans text-[9px] tracking-[0.22em] text-[#f7bdd4]/70 uppercase">
              Mins
            </p>
          </div>
          <span className="h-7 w-px bg-[#f2cf91]/25" />
          <div className="text-center">
            <p className="tabular-nums font-serif text-2xl font-semibold text-[#f07aa8] sm:text-3xl">
              {pad2(duration.remSeconds)}
            </p>
            <p className="font-sans text-[9px] tracking-[0.22em] text-[#f7bdd4]/70 uppercase">
              Secs
            </p>
          </div>
        </div>

        <p className="mt-2.5 font-sans text-[10px] tracking-[0.2em] text-[#fbf3f7]/55 uppercase">
          Every second cherished since {story.meta.relationshipStartDate}
        </p>

        {/* Slideshow Start CTA */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onStart}
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#f07aa8] via-[#f2a0bc] to-[#f2cf91] px-7 py-3.5 font-sans text-xs font-semibold tracking-[0.16em] text-[#210929] uppercase shadow-[0_12px_34px_rgba(240,122,168,0.36)] transition hover:brightness-105 active:scale-[0.98]"
          >
            <span>Open January</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>

          <button
            type="button"
            onClick={onJumpWrapped}
            className="glass-card rounded-full px-5 py-3 font-sans text-xs font-medium tracking-[0.14em] text-[#fae7c3] uppercase transition hover:border-[#f07aa8]/50"
          >
            Wrapped
          </button>

          <button
            type="button"
            onClick={onJumpFinale}
            className="glass-card rounded-full px-5 py-3 font-sans text-xs font-medium tracking-[0.14em] text-[#f7bdd4] uppercase transition hover:border-[#f2cf91]/50"
          >
            2027 Finale
          </button>
        </div>

        <p className="mt-5 font-serif text-sm italic text-[#f7bdd4]/70">
          Click Next, swipe, or use your arrow keys to step through each memory one by one.
        </p>
      </motion.div>
    </div>
  );
};
