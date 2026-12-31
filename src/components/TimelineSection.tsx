import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Heart,
  MapPin,
  Music,
  Sparkles,
  X,
} from 'lucide-react';
import { Season, StoryConfig, TimelineMemory } from '../types';
import { MediaFrame } from './MediaFrame';

interface TimelineSectionProps {
  story: StoryConfig;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
}

type FilterOption = 'All' | 'Photos' | 'Videos' | Season;

export const TimelineSection: React.FC<TimelineSectionProps> = ({
  story,
  favorites,
  onToggleFavorite,
}) => {
  const [filter, setFilter] = useState<FilterOption>('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filterOptions: FilterOption[] = [
    'All',
    'Photos',
    'Videos',
    'Winter',
    'Spring',
    'Summer',
    'Monsoon',
    'Autumn',
  ];

  const filteredMemories = useMemo(() => {
    return story.memories.filter((m) => {
      if (filter === 'All') return true;
      if (filter === 'Photos') return m.mediaType === 'photo';
      if (filter === 'Videos') return m.mediaType === 'video';
      return m.season === filter;
    });
  }, [story.memories, filter]);

  const selectedIndex = useMemo(
    () => (selectedId ? story.memories.findIndex((m) => m.id === selectedId) : -1),
    [story.memories, selectedId]
  );
  const selectedMemory: TimelineMemory | null =
    selectedIndex >= 0 ? story.memories[selectedIndex] : null;

  const navigateModal = (delta: number) => {
    if (selectedIndex < 0) return;
    const nextIdx = (selectedIndex + delta + story.memories.length) % story.memories.length;
    setSelectedId(story.memories[nextIdx].id);
  };

  const scrollToMonth = (id: string) => {
    setFilter('All');
    window.setTimeout(() => {
      document.getElementById(`memory-${id}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 60);
  };

  return (
    <section id="timeline" className="relative z-10 mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-2xl text-center"
      >
        <p className="font-sans text-[10px] tracking-[0.34em] text-[#e6c38d] uppercase sm:text-[11px]">
          {story.timelineIntro.eyebrow}
        </p>
        <h2 className="mt-3 font-serif text-4xl font-medium text-[#fbf3e6] sm:text-5xl md:text-6xl">
          {story.timelineIntro.title}
        </h2>
        <p className="mt-4 font-sans text-sm leading-relaxed text-[#f5eee6]/70 sm:text-base">
          {story.timelineIntro.subtitle}
        </p>
      </motion.div>

      {/* Quick Month Scrubber (J–D) */}
      <div className="mt-9 flex items-center justify-center">
        <div className="glass-card flex max-w-full items-center gap-1 overflow-x-auto rounded-full px-3 py-2 no-scrollbar">
          {story.memories.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => scrollToMonth(m.id)}
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-serif text-sm text-[#f5eee6]/65 transition hover:bg-[#e6c38d]/20 hover:text-[#f5e2bf] sm:w-auto sm:px-2.5 sm:text-xs"
              title={m.month}
            >
              <span className="sm:hidden">{m.shortMonth[0]}</span>
              <span className="hidden font-sans text-[10px] tracking-[0.14em] sm:inline">
                {m.shortMonth}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Filter Pills */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        {filterOptions.map((opt) => {
          const active = filter === opt;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => setFilter(opt)}
              className={`rounded-full border px-3.5 py-1.5 font-sans text-[11px] tracking-[0.1em] transition ${
                active
                  ? 'border-[#e6c38d]/60 bg-[#e6c38d]/18 text-[#f7e5c3]'
                  : 'border-white/10 bg-white/[0.02] text-[#f5eee6]/60 hover:border-[#e6c38d]/30 hover:text-[#f5eee6]'
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {/* Timeline Spine & Cards */}
      <div className="relative mt-14 sm:mt-20">
        {/* Vertical Golden Thread */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-[18px] top-0 w-px bg-gradient-to-b from-transparent via-[#e6c38d]/35 to-transparent md:left-1/2 md:-translate-x-1/2"
        />

        <div className="space-y-10 sm:space-y-14">
          {filteredMemories.map((memory, idx) => {
            const isEven = idx % 2 === 0;
            const isFav = favorites.includes(memory.id);
            return (
              <motion.article
                key={memory.id}
                id={`memory-${memory.id}`}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="relative grid grid-cols-1 items-center gap-6 pl-12 md:grid-cols-2 md:gap-14 md:pl-0"
              >
                {/* Golden Timeline Node */}
                <div
                  aria-hidden="true"
                  className="absolute left-[11px] top-7 z-10 flex h-[15px] w-[15px] items-center justify-center rounded-full border border-[#e6c38d]/75 bg-[#0c080b] shadow-[0_0_16px_rgba(230,195,141,0.45)] md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e6c38d]" />
                </div>

                {/* Media Frame Column */}
                <div className={isEven ? 'md:order-1' : 'md:order-2'}>
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedId(memory.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(memory.id);
                      }
                    }}
                    className="group relative cursor-pointer overflow-hidden rounded-[22px] border border-[#e6c38d]/20 bg-[#170f14] p-2 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition duration-500 hover:border-[#e6c38d]/45 hover:shadow-[0_24px_60px_rgba(230,195,141,0.12)] sm:p-2.5"
                  >
                    <div className="relative overflow-hidden rounded-2xl">
                      <MediaFrame
                        mediaType={memory.mediaType}
                        mediaSrc={memory.mediaSrc}
                        posterSrc={memory.posterSrc}
                        alt={`${memory.month} — ${memory.title}`}
                        label={memory.title}
                        monthTag={memory.month}
                        palette={memory.palette}
                        showPlaceholderHints={story.showPlaceholderHints}
                        className="aspect-[4/3] w-full transition-transform duration-700 group-hover:scale-[1.03]"
                        muted
                      />
                    </div>

                    {/* Polaroid-style subtle bottom strip */}
                    <div className="flex items-center justify-between px-2.5 pb-1.5 pt-3">
                      <span className="font-sans text-[10px] tracking-[0.26em] text-[#e6c38d]/85 uppercase">
                        {String(memory.monthIndex).padStart(2, '0')} · {memory.month}
                      </span>
                      <div className="flex items-center gap-2">
                        {memory.mediaType === 'video' && (
                          <Film className="h-3.5 w-3.5 text-[#f0d7ad]/70" />
                        )}
                        <button
                          type="button"
                          aria-label={isFav ? 'Remove from favorites' : 'Save memory to favorites'}
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleFavorite(memory.id);
                          }}
                          className="rounded-full p-1 transition hover:bg-white/5"
                        >
                          <Heart
                            className={`h-4 w-4 transition ${
                              isFav
                                ? 'fill-[#d8929b] text-[#d8929b] scale-110'
                                : 'text-[#f5eee6]/45 hover:text-[#d8929b]'
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Story Text Column */}
                <div
                  className={`${
                    isEven ? 'md:order-2 md:pl-2 md:text-left' : 'md:order-1 md:pr-2 md:text-right'
                  }`}
                >
                  <div
                    className={`flex flex-wrap items-center gap-2 text-[11px] text-[#e6c38d]/80 ${
                      isEven ? 'justify-start' : 'md:justify-end'
                    }`}
                  >
                    <span className="font-sans tracking-[0.2em] uppercase">{memory.dateLabel}</span>
                    <span className="text-[#e6c38d]/35">•</span>
                    <span className="rounded-full border border-[#d8929b]/30 bg-[#d8929b]/10 px-2.5 py-0.5 font-sans text-[10px] text-[#f0c7cc]">
                      {memory.season}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-serif text-3xl font-medium leading-tight text-[#fbf3e6] sm:text-4xl">
                    {memory.title}
                  </h3>

                  <p
                    className={`mt-1.5 inline-flex items-center gap-1.5 font-sans text-xs text-[#f5eee6]/55 ${
                      isEven ? '' : 'md:flex-row-reverse'
                    }`}
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#e6c38d]/70" />
                    <span>{memory.location}</span>
                  </p>

                  <p className="mt-3.5 font-sans text-sm leading-relaxed text-[#f5eee6]/75">
                    {memory.caption}
                  </p>

                  <div
                    className={`mt-4 flex flex-wrap items-center gap-3 ${
                      isEven ? 'justify-start' : 'md:justify-end'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedId(memory.id)}
                      className="inline-flex items-center gap-1.5 font-serif text-base italic text-[#e6c38d] underline decoration-[#e6c38d]/35 underline-offset-4 transition hover:text-[#fae6c4]"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Read the secret note</span>
                    </button>

                    {memory.songSnippet && (
                      <span className="inline-flex items-center gap-1 text-[11px] text-[#f5eee6]/45">
                        <Music className="h-3 w-3 text-[#d8929b]/70" />
                        <span>{memory.songSnippet}</span>
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Memory Lightbox Modal */}
      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#070407]/88 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card relative max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-[28px] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.85)] sm:p-6"
            >
              <button
                type="button"
                aria-label="Close memory"
                onClick={() => setSelectedId(null)}
                className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0c080b]/70 text-[#f5eee6] transition hover:border-[#e6c38d]/50"
              >
                <X className="h-4 w-4" />
              </button>

              <MediaFrame
                mediaType={selectedMemory.mediaType}
                mediaSrc={selectedMemory.mediaSrc}
                posterSrc={selectedMemory.posterSrc}
                alt={selectedMemory.title}
                label={selectedMemory.title}
                monthTag={selectedMemory.month}
                palette={selectedMemory.palette}
                showPlaceholderHints={story.showPlaceholderHints}
                className="aspect-[16/10] w-full rounded-2xl"
                controls={selectedMemory.mediaType === 'video'}
                muted={false}
              />

              <div className="mt-5 px-1 sm:px-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-sans text-[10px] tracking-[0.28em] text-[#e6c38d] uppercase">
                    {selectedMemory.month} · {selectedMemory.dateLabel}
                  </span>
                  <span className="rounded-full border border-[#d8929b]/35 bg-[#d8929b]/12 px-3 py-0.5 text-[10px] tracking-[0.12em] text-[#f2cdd2]">
                    {selectedMemory.mood}
                  </span>
                </div>

                <h3 className="mt-2 font-serif text-3xl font-medium text-[#fbf3e6] sm:text-4xl">
                  {selectedMemory.title}
                </h3>

                <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#f5eee6]/55">
                  <MapPin className="h-3.5 w-3.5 text-[#e6c38d]/75" />
                  <span>{selectedMemory.location}</span>
                </p>

                <p className="mt-4 font-sans text-sm leading-relaxed text-[#f5eee6]/80">
                  {selectedMemory.caption}
                </p>

                {/* Secret Note */}
                <div className="mt-5 rounded-2xl border border-[#e6c38d]/25 bg-[#e6c38d]/[0.06] p-4">
                  <p className="font-sans text-[10px] tracking-[0.26em] text-[#e6c38d] uppercase">
                    Private Margin Note
                  </p>
                  <p className="mt-1.5 font-serif text-lg italic leading-relaxed text-[#f8ebda]">
                    “{selectedMemory.secretNote}”
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(selectedMemory.id)}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs transition ${
                      favorites.includes(selectedMemory.id)
                        ? 'border-[#d8929b]/50 bg-[#d8929b]/20 text-[#fce4e7]'
                        : 'border-white/15 text-[#f5eee6]/75 hover:border-[#d8929b]/40'
                    }`}
                  >
                    <Heart
                      className={`h-3.5 w-3.5 ${
                        favorites.includes(selectedMemory.id) ? 'fill-[#d8929b] text-[#d8929b]' : ''
                      }`}
                    />
                    <span>
                      {favorites.includes(selectedMemory.id) ? 'Saved in Heart' : 'Favorite'}
                    </span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => navigateModal(-1)}
                      aria-label="Previous month"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#f5eee6] transition hover:border-[#e6c38d]/50"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateModal(1)}
                      aria-label="Next month"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#f5eee6] transition hover:border-[#e6c38d]/50"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
