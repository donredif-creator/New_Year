import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Film,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { StoryConfig } from '../types';
import { MediaFrame } from './MediaFrame';

interface MontageSectionProps {
  story: StoryConfig;
}

export const MontageSection: React.FC<MontageSectionProps> = ({ story }) => {
  const scenes = story.montage.scenes;
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [widescreen, setWidescreen] = useState(true);
  const [videoMuted, setVideoMuted] = useState(true);

  const currentScene = scenes[sceneIdx] || scenes[0];

  useEffect(() => {
    if (!isPlaying || !currentScene) return;
    const durationMs = currentScene.durationSec * 1000;
    const step = 100;
    const id = window.setInterval(() => {
      setProgress((prev) => {
        const next = prev + step / durationMs;
        if (next >= 1) {
          setSceneIdx((idx) => (idx + 1) % scenes.length);
          return 0;
        }
        return next;
      });
    }, step);
    return () => window.clearInterval(id);
  }, [isPlaying, currentScene, scenes.length]);

  const jumpScene = (idx: number) => {
    setSceneIdx((idx + scenes.length) % scenes.length);
    setProgress(0);
  };

  if (!currentScene) return null;

  return (
    <div className="mx-auto flex h-full w-full max-w-5xl flex-col justify-center overflow-y-auto px-4 py-3 no-scrollbar sm:px-6">
      <div className="mb-3 text-center">
        <p className="font-sans text-[10px] tracking-[0.3em] text-[#f2cf91] uppercase">
          {story.montage.eyebrow}
        </p>
        <h2 className="mt-1 font-serif text-3xl font-medium text-[#fff6fa] sm:text-4xl">
          {story.montage.title}
        </h2>
      </div>

      <div className="glass-card overflow-hidden rounded-[26px] p-2.5 sm:p-4">
        <div
          className={`relative w-full overflow-hidden rounded-2xl bg-[#0a0512] transition-all duration-500 ${
            widescreen
              ? 'aspect-[16/10] max-h-[54svh] sm:aspect-[2.15/1]'
              : 'mx-auto aspect-[4/5] max-h-[54svh]'
          }`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScene.id}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <MediaFrame
                mediaType={currentScene.mediaType}
                mediaSrc={currentScene.mediaSrc}
                alt={currentScene.label}
                label={currentScene.label}
                monthTag={`SCENE 0${sceneIdx + 1}`}
                palette={currentScene.palette}
                showPlaceholderHints={story.showPlaceholderHints}
                className="h-full w-full"
                kenBurns={isPlaying}
                autoPlayVideo={isPlaying}
                muted={videoMuted}
              />
            </motion.div>
          </AnimatePresence>

          <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-[#0d0516]/70 to-transparent px-4 py-2.5 text-[10px] tracking-[0.24em] text-[#fae7c3] uppercase">
            <span className="inline-flex items-center gap-1.5">
              <Film className="h-3 w-3 text-[#f07aa8]" />
              <span>{currentScene.label}</span>
            </span>
            <span>
              {String(sceneIdx + 1).padStart(2, '0')} / {String(scenes.length).padStart(2, '0')}
            </span>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0d0516]/88 via-[#0d0516]/45 to-transparent px-5 pb-5 pt-12 text-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={currentScene.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.45 }}
                className="mx-auto max-w-2xl font-serif text-lg italic leading-snug text-[#fff5fa] sm:text-2xl"
              >
                “{currentScene.caption}”
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-3 px-1">
          <div className="flex items-center gap-1.5">
            {scenes.map((scene, i) => {
              const fill = i < sceneIdx ? 100 : i === sceneIdx ? progress * 100 : 0;
              return (
                <button
                  key={scene.id}
                  type="button"
                  aria-label={`Jump to ${scene.label}`}
                  onClick={() => jumpScene(i)}
                  className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15"
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#f07aa8] to-[#f2cf91]"
                    style={{ width: `${Math.min(100, Math.max(0, fill))}%` }}
                  />
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous scene"
                onClick={() => jumpScene(sceneIdx - 1)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[#fae7c3]"
              >
                <SkipBack className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                aria-label={isPlaying ? 'Pause montage' : 'Play montage'}
                onClick={() => setIsPlaying((p) => !p)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-[#f07aa8] to-[#f2cf91] text-[#210929]"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4 fill-current" />
                ) : (
                  <Play className="ml-0.5 h-4 w-4 fill-current" />
                )}
              </button>
              <button
                type="button"
                aria-label="Next scene"
                onClick={() => jumpScene(sceneIdx + 1)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[#fae7c3]"
              >
                <SkipForward className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setVideoMuted((m) => !m)}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 text-[10px] text-[#fae7c3]"
              >
                {videoMuted ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3 text-[#f07aa8]" />}
                <span>{videoMuted ? 'Muted' : 'Audio'}</span>
              </button>
              <button
                type="button"
                onClick={() => setWidescreen((w) => !w)}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 text-[10px] text-[#fae7c3]"
              >
                {widescreen ? <Minimize2 className="h-3 w-3" /> : <Maximize2 className="h-3 w-3" />}
                <span>{widescreen ? 'Portrait' : 'Cinema'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1 no-scrollbar sm:justify-center">
        {scenes.map((scene, i) => (
          <button
            key={scene.id}
            type="button"
            onClick={() => jumpScene(i)}
            className={`shrink-0 rounded-full border px-3 py-1 text-[10px] transition ${
              i === sceneIdx
                ? 'border-[#f07aa8]/65 bg-[#f07aa8]/20 text-[#fff2f7]'
                : 'border-white/10 bg-white/[0.03] text-[#fbf3f7]/60'
            }`}
          >
            {scene.label}
          </button>
        ))}
      </div>
    </div>
  );
};
