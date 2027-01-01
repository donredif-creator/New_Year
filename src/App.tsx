import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DEFAULT_STORY_DATA } from './data/storyData';
import { StoryConfig } from './types';
import { soundEngine } from './utils/audio';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { EnvelopeIntro } from './components/EnvelopeIntro';
import { SlideDefinition, SlideshowShell } from './components/SlideshowShell';
import { HeroSection } from './components/HeroSection';
import { MemorySlide } from './components/MemorySlide';
import { WrappedSection } from './components/WrappedSection';
import { MontageSection } from './components/MontageSection';
import { LoveCardsSection } from './components/LoveCardsSection';
import { LoveLetterSection } from './components/LoveLetterSection';
import { CountdownSection } from './components/CountdownSection';
import { FireworksFinaleSection } from './components/FireworksFinaleSection';
import { FinalQuestionSection } from './components/FinalQuestionSection';
import { CustomizeDrawer } from './components/CustomizeDrawer';

const STORAGE_STORY_KEY = '365-days-of-us-custom-story-v2';
const STORAGE_FAVS_KEY = '365-days-of-us-favorites-v1';

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 52 : -52,
    opacity: 0,
    scale: 0.985,
    filter: 'blur(4px)',
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -52 : 52,
    opacity: 0,
    scale: 0.985,
    filter: 'blur(4px)',
  }),
};

export function App() {
  const [story, setStory] = useState<StoryConfig>(() => {
    if (!DEFAULT_STORY_DATA.enableEditor) {
      return DEFAULT_STORY_DATA;
    }
    try {
      const saved = window.localStorage.getItem(STORAGE_STORY_KEY);
      if (saved) {
        return { ...DEFAULT_STORY_DATA, ...JSON.parse(saved) };
      }
    } catch {
      // ignore corrupted storage
    }
    return DEFAULT_STORY_DATA;
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_FAVS_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [finaleBurstTrigger, setFinaleBurstTrigger] = useState(0);

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const slides: SlideDefinition[] = useMemo(() => {
    const list: SlideDefinition[] = [
      {
        id: 'hero',
        label: story.meta.siteTitle,
        shortLabel: 'Cover',
        group: 'Intro',
        subtitle: story.meta.heroTagline,
      },
      ...story.memories.flatMap((m) => {
        const extra = m.extraMedia || [];
        const totalParts = 1 + extra.length;
        return Array.from({ length: totalParts }, (_, partIdx) => ({
          id: totalParts > 1 ? `memory-${m.id}--${partIdx}` : `memory-${m.id}`,
          label:
            totalParts > 1
              ? `${m.month} · ${partIdx + 1}/${totalParts}`
              : `${m.month} · ${story.meta.yearReviewed}`,
          shortLabel: totalParts > 1 ? `${m.month} ${partIdx + 1}` : m.month,
          group: 'Memories' as const,
          subtitle: m.season,
        }));
      }),
      {
        id: 'wrapped',
        label: story.wrapped.headline,
        shortLabel: 'Wrapped',
        group: 'Chapters',
      },
      {
        id: 'montage',
        label: 'Cinematic Montage',
        shortLabel: 'Reel',
        group: 'Chapters',
      },
      {
        id: 'cards',
        label: 'Love Cards & Voucher',
        shortLabel: 'Love Cards',
        group: 'Chapters',
      },
      {
        id: 'letter',
        label: 'Love Letter',
        shortLabel: 'Letter',
        group: 'Chapters',
      },
    ];

    if (story.countdown.enabled) {
      list.push({
        id: 'countdown',
        label: 'Midnight Countdown · IST',
        shortLabel: 'IST Clock',
        group: 'Finale',
      });
    }

    list.push(
      {
        id: 'finale',
        label: `Happy New Year ${story.meta.nextYear}`,
        shortLabel: 'Fireworks',
        group: 'Finale',
      },
      {
        id: 'question',
        label: 'One Last Question',
        shortLabel: 'Forever?',
        group: 'Finale',
      }
    );

    return list;
  }, [story]);

  const safeIndex = Math.min(slideIndex, Math.max(0, slides.length - 1));
  const currentSlide = slides[safeIndex];

  const goTo = useCallback(
    (nextIdx: number) => {
      const clamped = Math.max(0, Math.min(slides.length - 1, nextIdx));
      if (clamped === safeIndex) return;
      setDirection(clamped > safeIndex ? 1 : -1);
      setSlideIndex(clamped);
    },
    [slides.length, safeIndex]
  );

  const goNext = useCallback(() => goTo(safeIndex + 1), [goTo, safeIndex]);
  const goPrev = useCallback(() => goTo(safeIndex - 1), [goTo, safeIndex]);

  const findSlideIndex = useCallback(
    (id: string) => slides.findIndex((s) => s.id === id),
    [slides]
  );

  useEffect(() => {
    document.title = `${story.meta.siteTitle} — ${story.meta.heroTagline}`;
  }, [story.meta.siteTitle, story.meta.heroTagline]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_FAVS_KEY, JSON.stringify(favorites));
    } catch {
      // ignore quota errors
    }
  }, [favorites]);

  // Keyboard arrow navigation
  useEffect(() => {
    if (!envelopeOpen || editorOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') goNext();
      else if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [envelopeOpen, editorOpen, goNext, goPrev]);

  const handleUpdateStory = (next: StoryConfig) => {
    setStory(next);
    try {
      window.localStorage.setItem(STORAGE_STORY_KEY, JSON.stringify(next));
    } catch {
      // ignore quota errors
    }
  };

  const handleResetStory = () => {
    setStory(DEFAULT_STORY_DATA);
    try {
      window.localStorage.removeItem(STORAGE_STORY_KEY);
    } catch {
      // ignore
    }
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleMusic = async () => {
    const nowPlaying = await soundEngine.toggleAmbient(story.meta.musicUrl);
    setMusicPlaying(nowPlaying);
  };

  const handleEnterFromEnvelope = () => {
    setSlideIndex(0);
    setDirection(1);
    setEnvelopeOpen(true);
  };

  const handleReplayEnvelope = () => {
    setEnvelopeOpen(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('canvas') || target.closest('input') || target.closest('textarea')) {
      touchStartX.current = null;
      return;
    }
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;
    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const getNextButtonLabel = () => {
    const next = slides[safeIndex + 1];
    if (!next) return 'Next';
    if (currentSlide?.id === 'hero') return 'Begin';
    if (next.group === 'Memories') return next.shortLabel;
    return `Next`;
  };

  const renderCurrentSlide = () => {
    if (!currentSlide) return null;

    if (currentSlide.id === 'hero') {
      return (
        <HeroSection
          story={story}
          onStart={() => goTo(1)}
          onJumpWrapped={() => {
            const idx = findSlideIndex('wrapped');
            if (idx >= 0) goTo(idx);
          }}
          onJumpFinale={() => {
            const idx = findSlideIndex('finale');
            if (idx >= 0) goTo(idx);
          }}
        />
      );
    }

    if (currentSlide.id.startsWith('memory-')) {
      const raw = currentSlide.id.replace('memory-', '');
      const [memId, partStr] = raw.split('--');
      const initialMediaIndex = partStr ? Number(partStr) : 0;
      const memory = story.memories.find((m) => m.id === memId);
      if (!memory) return null;
      return (
        <MemorySlide
          memory={memory}
          story={story}
          initialMediaIndex={initialMediaIndex}
          isFavorite={favorites.includes(memory.id)}
          onToggleFavorite={handleToggleFavorite}
          onSelectMonth={(monthIdx) => {
            const m = story.memories.find((item) => item.monthIndex === monthIdx);
            if (!m) return;
            const targetId =
              m.extraMedia && m.extraMedia.length > 0
                ? `memory-${m.id}--0`
                : `memory-${m.id}`;
            const idx = findSlideIndex(targetId);
            if (idx >= 0) goTo(idx);
          }}
        />
      );
    }

    if (currentSlide.id === 'wrapped') {
      return <WrappedSection story={story} favoriteCount={favorites.length} />;
    }

    if (currentSlide.id === 'montage') {
      return <MontageSection story={story} />;
    }

    if (currentSlide.id === 'cards') {
      return (
        <LoveCardsSection
          story={story}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
        />
      );
    }

    if (currentSlide.id === 'letter') {
      return <LoveLetterSection story={story} />;
    }

    if (currentSlide.id === 'countdown') {
      return (
        <CountdownSection
          story={story}
          onTriggerFinale={() => {
            setFinaleBurstTrigger((n) => n + 1);
            const idx = findSlideIndex('finale');
            if (idx >= 0) goTo(idx);
          }}
        />
      );
    }

    if (currentSlide.id === 'finale') {
      return (
        <FireworksFinaleSection
          story={story}
          finaleBurstTrigger={finaleBurstTrigger}
        />
      );
    }

    return (
      <FinalQuestionSection
        story={story}
        onReplayEnvelope={handleReplayEnvelope}
        onYesCelebration={() => setFinaleBurstTrigger((n) => n + 1)}
      />
    );
  };

  return (
    <div className="relative h-[100svh] w-full overflow-hidden text-[#fbf3f7]">
      <AmbientBackdrop intensity={envelopeOpen ? 'subtle' : 'rich'} />

      <AnimatePresence mode="wait">
        {!envelopeOpen ? (
          <EnvelopeIntro
            key="envelope"
            story={story}
            onEnter={handleEnterFromEnvelope}
          />
        ) : (
          <SlideshowShell
            key="slideshow"
            slides={slides}
            currentIndex={safeIndex}
            onGoTo={goTo}
            onPrev={goPrev}
            onNext={goNext}
            musicPlaying={musicPlaying}
            onToggleMusic={handleToggleMusic}
            onReplayEnvelope={handleReplayEnvelope}
            enableEditor={story.enableEditor}
            onOpenEditor={() => setEditorOpen(true)}
            favoriteCount={favorites.length}
            coupleMonogram={story.meta.monogram}
            nextLabel={getNextButtonLabel()}
          >
            <div
              className="relative h-full w-full"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentSlide?.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  {renderCurrentSlide()}
                </motion.div>
              </AnimatePresence>
            </div>
          </SlideshowShell>
        )}
      </AnimatePresence>

      <CustomizeDrawer
        isOpen={editorOpen}
        onClose={() => setEditorOpen(false)}
        story={story}
        onUpdate={handleUpdateStory}
        onReset={handleResetStory}
      />
    </div>
  );
}

export default App;
