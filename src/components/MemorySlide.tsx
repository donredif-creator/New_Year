import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, MapPin, Music, Sparkles } from 'lucide-react';
import { StoryConfig, TimelineMemory } from '../types';
import { MediaFrame } from './MediaFrame';

interface MemorySlideProps {
  memory: TimelineMemory;
  story: StoryConfig;
  initialMediaIndex?: number;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onSelectMonth: (monthIndex: number) => void;
}

export const MemorySlide: React.FC<MemorySlideProps> = ({
  memory,
  story,
  initialMediaIndex = 0,
  isFavorite,
  onToggleFavorite,
  onSelectMonth,
}) => {
  const [noteOpen, setNoteOpen] = useState(false);
  const [mediaIdx, setMediaIdx] = useState(initialMediaIndex);

  useEffect(() => {
    setMediaIdx(initialMediaIndex);
    setNoteOpen(false);
  }, [memory.id, initialMediaIndex]);

  const mediaList = [
    { mediaType: memory.mediaType, mediaSrc: memory.mediaSrc, posterSrc: memory.posterSrc, label: '1' },
    ...(memory.extraMedia || []).map((item, idx) => ({
      mediaType: item.mediaType,
      mediaSrc: item.mediaSrc,
      posterSrc: undefined,
      label: item.label || String(idx + 2),
    })),
  ];
  const activeMedia = mediaList[Math.min(mediaIdx, mediaList.length - 1)] || mediaList[0];

  return (
    <div className="mx-auto flex h-full w-full max-w-5xl flex-col justify-center overflow-y-auto px-4 py-3 no-scrollbar sm:px-6 sm:py-5">
      {/* Main Split Card (stacked on mobile, magazine spread on desktop) */}
      <div className="glass-card my-auto grid w-full grid-cols-1 items-center gap-5 overflow-hidden rounded-[28px] p-3.5 sm:p-5 md:grid-cols-12 md:gap-7 md:rounded-[34px] md:p-6">
        {/* Media Column */}
        <div className="md:col-span-6 lg:col-span-7">
          <div className="relative overflow-hidden rounded-[22px] border border-[#f2cf91]/25 bg-[#190b28] p-1.5 shadow-[0_18px_48px_rgba(8,3,18,0.65)]">
            <MediaFrame
              mediaType={activeMedia.mediaType}
              mediaSrc={activeMedia.mediaSrc}
              posterSrc={activeMedia.posterSrc}
              alt={`${memory.month} — ${memory.title}`}
              label={memory.title}
              monthTag={memory.month}
              palette={memory.palette}
              showPlaceholderHints={story.showPlaceholderHints}
              className="aspect-[4/3] w-full rounded-[18px] sm:aspect-[16/11]"
              controls={activeMedia.mediaType === 'video'}
              muted
              autoPlayVideo
            />
          </div>

          {/* Bonus photo/video switcher when this month has multiple files */}
          {mediaList.length > 1 && (
            <div className="mt-2.5 flex items-center justify-center gap-2">
              {mediaList.map((item, idx) => {
                const isActive = idx === mediaIdx;
                return (
                  <button
                    key={item.mediaSrc}
                    type="button"
                    onClick={() => setMediaIdx(idx)}
                    className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 font-sans text-[10px] tracking-[0.12em] uppercase transition ${isActive
                      ? 'border-[#f07aa8]/70 bg-[#f07aa8]/22 text-[#fff3f8]'
                      : 'border-white/12 bg-white/[0.03] text-[#fae7c3]/70 hover:border-[#f2cf91]/45'
                      }`}
                  >
                    <span>
                      {item.mediaType === 'video' ? `Video ${idx + 1}` : `Photo ${idx + 1}`}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Month quick-jump indicator strip */}
          <div className="mt-3 flex items-center justify-center gap-1.5 overflow-x-auto no-scrollbar">
            {story.memories.map((m) => {
              const active = m.id === memory.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  title={m.month}
                  onClick={() => onSelectMonth(m.monthIndex)}
                  className={`flex h-6 items-center justify-center rounded-full px-1.5 font-sans text-[9px] tracking-[0.08em] transition ${active
                    ? 'bg-gradient-to-r from-[#f07aa8] to-[#f2cf91] px-2.5 font-semibold text-[#200a28]'
                    : 'text-[#fbf3f7]/40 hover:bg-white/10 hover:text-[#fae7c3]'
                    }`}
                >
                  {active ? m.shortMonth : m.shortMonth[0]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Story Column */}
        <div className="flex flex-col justify-center px-1 pb-1 md:col-span-6 lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#f07aa8]/18 px-3 py-1 font-sans text-[10px] font-medium tracking-[0.22em] text-[#f7bdd4] uppercase">
                {String(memory.monthIndex).padStart(2, '0')} · {memory.month}
              </span>
              <span className="rounded-full border border-[#f2cf91]/30 px-2.5 py-0.5 font-sans text-[10px] text-[#fae7c3]/85">
                {memory.season}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onToggleFavorite(memory.id)}
              aria-label={isFavorite ? 'Remove favorite' : 'Favorite memory'}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition ${isFavorite
                ? 'border-[#f07aa8]/65 bg-[#f07aa8]/22 text-[#f7bdd4]'
                : 'border-white/12 bg-white/[0.03] text-[#fbf3f7]/55 hover:border-[#f07aa8]/45'
                }`}
            >
              <Heart className={`h-4 w-4 ${isFavorite ? 'fill-[#f07aa8] text-[#f07aa8]' : ''}`} />
            </button>
          </div>

          <p className="mt-3 font-sans text-[11px] tracking-[0.18em] text-[#f2cf91]/85 uppercase">
            {memory.dateLabel}
          </p>

          <h2 className="mt-1.5 font-serif text-3xl font-medium leading-[1.08] text-[#fff6fa] sm:text-4xl">
            {memory.title}
          </h2>

          <p className="mt-2 inline-flex items-center gap-1.5 font-sans text-xs text-[#fbf3f7]/60">
            <MapPin className="h-3.5 w-3.5 text-[#f07aa8]" />
            <span>{memory.location}</span>
          </p>

          <p className="mt-3.5 font-sans text-[13.5px] leading-relaxed text-[#fbf3f7]/82 sm:text-sm">
            {memory.caption}
          </p>

          {memory.songSnippet && (
            <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-[#f2cf91]/80">
              <Music className="h-3.5 w-3.5 text-[#f07aa8]" />
              <span>{memory.songSnippet}</span>
            </p>
          )}

          {/* Expandable Private Margin Note */}
          <div className="mt-4">
            <button
              type="button"
              onClick={() => setNoteOpen((o) => !o)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#f2cf91]/35 bg-[#f2cf91]/10 px-4 py-2 font-serif text-sm italic text-[#fae7c3] transition hover:border-[#f07aa8]/60 hover:bg-[#f07aa8]/15"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#f2cf91]" />
              <span>{noteOpen ? 'Hide secret note' : 'Reveal my secret note'}</span>
            </button>

            <AnimatePresence initial={false}>
              {noteOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginTop: 10 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="rounded-2xl border border-[#f07aa8]/30 bg-[#f07aa8]/10 px-4 py-3">
                    <p className="font-serif text-base italic leading-relaxed text-[#fff2f7]">
                      “{memory.secretNote}”
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};
