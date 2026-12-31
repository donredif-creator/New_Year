import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FastForward, Feather, Pause, Play, RotateCcw } from 'lucide-react';
import { StoryConfig } from '../types';
import { soundEngine } from '../utils/audio';

interface LoveLetterSectionProps {
  story: StoryConfig;
}

export const LoveLetterSection: React.FC<LoveLetterSectionProps> = ({ story }) => {
  const fullText = useMemo(() => {
    const body = story.letter.paragraphs.join('\n\n');
    return `${story.letter.salutation}\n\n${body}`;
  }, [story.letter.salutation, story.letter.paragraphs]);

  const [isTyping, setIsTyping] = useState(true);
  const [charCount, setCharCount] = useState(0);
  const [speedMode, setSpeedMode] = useState<'gentle' | 'brisk'>('gentle');

  const isComplete = charCount >= fullText.length;

  useEffect(() => {
    if (!isTyping || isComplete) return;
    const nextChar = fullText[charCount];
    let delay = speedMode === 'gentle' ? 28 : 11;
    if (nextChar === '.' || nextChar === '!' || nextChar === '?') delay *= 4.6;
    else if (nextChar === ',' || nextChar === '—' || nextChar === ';') delay *= 2.5;
    else if (nextChar === '\n') delay *= 4;

    const id = window.setTimeout(() => {
      setCharCount((c) => c + 1);
      if (charCount % 3 === 0 && nextChar !== ' ' && nextChar !== '\n') {
        soundEngine.playTypeTick();
      }
    }, delay);

    return () => window.clearTimeout(id);
  }, [isTyping, isComplete, charCount, fullText, speedMode]);

  const handleReplay = () => {
    setCharCount(0);
    setIsTyping(true);
  };

  const handleSkip = () => {
    setCharCount(fullText.length);
    setIsTyping(false);
  };

  const parts = fullText.slice(0, charCount).split('\n\n');

  return (
    <div className="mx-auto flex h-full w-full max-w-3xl flex-col px-4 py-3 sm:px-6">
      <div className="shrink-0 text-center">
        <p className="font-sans text-[10px] tracking-[0.3em] text-[#f2cf91] uppercase">
          {story.letter.eyebrow}
        </p>
        <h2 className="mt-1 font-serif text-3xl font-medium text-[#fff6fa] sm:text-4xl">
          {story.letter.title}
        </h2>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (isComplete) handleReplay();
              else setIsTyping((t) => !t);
            }}
            className="glass-card inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] text-[#fae7c3]"
          >
            {isComplete ? (
              <>
                <RotateCcw className="h-3 w-3 text-[#f07aa8]" />
                <span>Replay</span>
              </>
            ) : isTyping ? (
              <>
                <Pause className="h-3 w-3 text-[#f07aa8]" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3 text-[#f07aa8]" />
                <span>Resume</span>
              </>
            )}
          </button>

          {!isComplete && (
            <>
              <button
                type="button"
                onClick={() => setSpeedMode((s) => (s === 'gentle' ? 'brisk' : 'gentle'))}
                className="glass-card rounded-full px-3.5 py-1.5 text-[11px] text-[#f7bdd4]"
              >
                {speedMode === 'gentle' ? 'Gentle' : 'Brisk'}
              </button>

              <button
                type="button"
                onClick={handleSkip}
                className="glass-card inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[11px] text-[#fae7c3]"
              >
                <FastForward className="h-3 w-3 text-[#f07aa8]" />
                <span>Read All</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Scrollable Blush-Ivory Parchment Sheet inside Slide */}
      <article className="paper-texture relative mx-auto mt-3.5 w-full flex-1 overflow-y-auto rounded-[24px] border border-[#e3b2c4] px-6 py-7 text-[#2b1829] shadow-[0_28px_80px_rgba(6,2,16,0.72)] sm:px-11 sm:py-9">
        <div className="pointer-events-none absolute inset-3 rounded-[18px] border border-[#d1a158]/28" />

        <div className="relative z-10 flex items-center justify-between border-b border-[#d1a158]/28 pb-3 text-[#8a4d6d]">
          <span className="font-typewriter text-[10px] tracking-[0.06em] uppercase sm:text-xs">
            {story.letter.dateLine}
          </span>
          <Feather className="h-4 w-4 text-[#d94f8a]" />
        </div>

        <div className="relative z-10 mt-6 space-y-4 font-typewriter text-[13.5px] leading-[1.82] text-[#2d1a2c] sm:text-[15px]">
          {parts.map((para, idx) => {
            const isLast = idx === parts.length - 1;
            const isSalutation = idx === 0;
            return (
              <p
                key={idx}
                className={isSalutation ? 'font-serif text-2xl font-medium italic text-[#6d1f49]' : ''}
              >
                {para}
                {isLast && !isComplete && (
                  <span
                    aria-hidden="true"
                    className="caret-blink ml-0.5 inline-block h-[1.15em] w-[2px] translate-y-[2px] bg-[#c93e7a]"
                  />
                )}
              </p>
            );
          })}
        </div>

        <motion.div
          initial={false}
          animate={{ opacity: isComplete ? 1 : 0, y: isComplete ? 0 : 10 }}
          transition={{ duration: 0.6 }}
          className={`relative z-10 mt-7 border-t border-[#d1a158]/25 pt-5 ${
            isComplete ? 'pointer-events-auto' : 'pointer-events-none select-none'
          }`}
        >
          <p className="font-typewriter text-xs text-[#694462] sm:text-sm">
            {story.letter.closingLine}
          </p>
          <p
            className="mt-1 text-5xl text-[#9b2c66]"
            style={{ fontFamily: '"Pinyon Script", "Cormorant Garamond", cursive' }}
          >
            {story.letter.signature}
          </p>
          <p className="mt-4 rounded-xl border border-[#d94f8a]/25 bg-[#f6e3ea]/75 px-4 py-2.5 font-serif text-sm italic leading-relaxed text-[#5c304b] sm:text-base">
            {story.letter.ps}
          </p>
        </motion.div>
      </article>
    </div>
  );
};
