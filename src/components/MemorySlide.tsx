import React, { useEffect, useRef, useState } from 'react';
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
  const [mediaIdx, setMediaIdx] = useState(initialMediaIndex);
  const [noteOpen, setNoteOpen] = useState(false);
  const noteRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMediaIdx(initialMediaIndex);
    setNoteOpen(false);
  }, [memory.id, initialMediaIndex]);

  const handleToggleNote = () => {
    setNoteOpen((prev) => {
      const next = !prev;
      if (next) {
        window.setTimeout(() => {
          noteRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 120);
      }
      return next;
    });
  };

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
    <div className="mx-auto flex h-full w-full max-w-5xl flex-col overflow-y-auto px-3 py-2 no-scrollbar sm:px-6 sm:py-4">
      {/* Main Split Card (compact mobile stack so photo + caption + Secret Note fit on one screen) */}
      <div className="glass-card my-auto grid w-full shrink-0 grid-cols-1 items-center gap-3 rounded-[24px] p-2.5 sm:gap-5 sm:rounded-[28px] sm:p-5 md:grid-cols-12 md:gap-7 md:rounded-[34px] md:p-6">
        {/* Media Column */}
        <div className="md:col-span-6 lg:col-span-7">
          <div className="relative overflow-hidden rounded-[18px] border border-[#f2cf91]/25 bg-[#190b28] p-1 shadow-[0_14px_38px_rgba(8,3,18,0.62)] sm:rounded-[20px] sm:p-1.5">
            <MediaFrame
              mediaType={activeMedia.mediaType}
              mediaSrc={activeMedia.mediaSrc}
              posterSrc={activeMedia.posterSrc}
              alt={`${memory.month} — ${memory.title}`}
              label={memory.title}
              monthTag={memory.month}
              palette={memory.palette}
              showPlaceholderHints={story.showPlaceholderHints}
              className="aspect-[16/10] max-h-[30svh] w-full rounded-[14px] sm:aspect-[4/3] sm:max-h-[42svh] sm:rounded-[16px] md:aspect-[16/11] md:max-h-[58svh]"
              controls={activeMedia.mediaType === 'video'}
              muted
              autoPlayVideo
            />
          </div>

          {/* Bonus photo/video switcher when this month has multiple files */}
          {mediaList.length > 1 && (
            <div className="mt-1.5 flex items-center justify-center gap-1.5 sm:mt-2 sm:gap-2">
              {mediaList.map((item, idx) => {
                const isActive = idx === mediaIdx;
                return (
                  <button
                    key={item.mediaSrc}
                    type="button"
                    onClick={() => setMediaIdx(idx)}
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-sans text-[9px] tracking-[0.12em] uppercase transition sm:px-3 sm:py-1 sm:text-[10px] ${
                      isActive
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

          {/* Month quick-jump indicator strip (shown on sm+ to maximize mobile space for Secret Note) */}
          <div className="mt-2.5 hidden items-center justify-center gap-1.5 overflow-x-auto no-scrollbar sm:flex">
            {story.memories.map((m) => {
              const active = m.id === memory.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  title={m.month}
                  onClick={() => onSelectMonth(m.monthIndex)}
                  className={`flex h-6 items-center justify-center rounded-full px-1.5 font-sans text-[9px] tracking-[0.08em] transition ${
                    active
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
        <div className="flex flex-col justify-center px-1 pb-0.5 md:col-span-6 lg:col-span-5">
          {/* Top badge row + heart */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="rounded-full bg-[#f07aa8]/18 px-2.5 py-0.5 font-sans text-[9px] font-medium tracking-[0.2em] text-[#f7bdd4] uppercase sm:px-3 sm:py-1 sm:text-[10px]">
                {String(memory.monthIndex).padStart(2, '0')} · {memory.month}
              </span>
              <span className="rounded-full border border-[#f2cf91]/30 px-2 py-0.5 font-sans text-[9px] text-[#fae7c3]/85 sm:px-2.5 sm:text-[10px]">
                {memory.dateLabel}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onToggleFavorite(memory.id)}
              aria-label={isFavorite ? 'Remove favorite' : 'Favorite memory'}
              className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition sm:h-9 sm:w-9 ${
                isFavorite
                  ? 'border-[#f07aa8]/65 bg-[#f07aa8]/22 text-[#f7bdd4]'
                  : 'border-white/12 bg-white/[0.03] text-[#fbf3f7]/55 hover:border-[#f07aa8]/45'
              }`}
            >
              <Heart className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${isFavorite ? 'fill-[#f07aa8] text-[#f07aa8]' : ''}`} />
            </button>
          </div>

          <h2 className="mt-1.5 font-serif text-[22px] font-medium leading-[1.1] text-[#fff6fa] sm:mt-2.5 sm:text-3xl md:text-4xl">
            {memory.title}
          </h2>

          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[10px] text-[#fbf3f7]/60 sm:mt-1.5 sm:text-xs">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3 shrink-0 text-[#f07aa8] sm:h-3.5 sm:w-3.5" />
              <span>{memory.location}</span>
            </span>
            {memory.songSnippet && (
              <span className="inline-flex items-center gap-1 text-[#f2cf91]/80">
                <Music className="h-3 w-3 shrink-0 text-[#f07aa8]" />
                <span className="truncate">{memory.songSnippet}</span>
              </span>
            )}
          </div>

          <p className="mt-2 font-sans text-[12px] leading-[1.5] text-[#fbf3f7]/84 sm:mt-3 sm:text-sm sm:leading-relaxed">
            {memory.caption}
          </p>

          {/* Tap-to-reveal Private Secret Note (button always visible on mobile, text stays secret until tapped!) */}
          {memory.secretNote?.trim() && (
            <div ref={noteRef} className="mt-2.5 sm:mt-4">
              <button
                type="button"
                onClick={handleToggleNote}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#f2cf91]/45 bg-gradient-to-r from-[#f07aa8]/22 via-[#9b59d0]/18 to-[#f2cf91]/18 px-4 py-2 font-sans text-[11px] font-medium tracking-[0.14em] text-[#fae7c3] uppercase shadow-[0_6px_20px_rgba(240,122,168,0.16)] transition hover:border-[#f07aa8]/75 active:scale-[0.98] sm:w-auto sm:py-2.5"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#f07aa8]" />
                <span>{noteOpen ? 'Hide Secret Note' : 'Tap to Reveal Secret Note'}</span>
              </button>

              <AnimatePresence initial={false}>
                {noteOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, marginTop: 0 }}
                    animate={{ opacity: 1, height: 'auto', marginTop: 10 }}
                    exit={{ opacity: 0, height: 0, marginTop: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="rounded-2xl border border-[#f07aa8]/45 bg-gradient-to-br from-[#f07aa8]/22 via-[#9b59d0]/14 to-[#f2cf91]/12 px-3.5 py-2.5 shadow-[0_8px_24px_rgba(240,122,168,0.14)] sm:px-4 sm:py-3">
                      <p className="inline-flex items-center gap-1.5 font-sans text-[9px] font-semibold tracking-[0.22em] text-[#f2cf91] uppercase sm:text-[10px]">
                        <Sparkles className="h-3 w-3 text-[#f07aa8]" />
                        <span>Secret Note</span>
                      </p>
                      <p className="mt-0.5 font-serif text-[16px] italic leading-snug text-[#fff3f8] sm:mt-1 sm:text-lg">
                        “{memory.secretNote}”
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
