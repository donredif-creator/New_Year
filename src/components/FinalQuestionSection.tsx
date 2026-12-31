import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Heart, MailOpen, Sparkles, Ticket } from 'lucide-react';
import { StoryConfig } from '../types';
import { downloadDateTicket } from '../utils/canvasExports';
import { soundEngine } from '../utils/audio';

interface FinalQuestionSectionProps {
  story: StoryConfig;
  onReplayEnvelope: () => void;
  onYesCelebration: () => void;
}

export const FinalQuestionSection: React.FC<FinalQuestionSectionProps> = ({
  story,
  onReplayEnvelope,
  onYesCelebration,
}) => {
  const [answer, setAnswer] = useState<'none' | 'yes' | 'later'>('none');
  const [confetti, setConfetti] = useState<
    { id: number; x: number; y: number; rot: number; color: string; size: number }[]
  >([]);

  const handleYes = () => {
    setAnswer('yes');
    soundEngine.playWaxChime();
    onYesCelebration();
    const colors = ['#f07aa8', '#f7bdd4', '#f2cf91', '#fae7c3', '#c595f5'];
    setConfetti(
      Array.from({ length: 48 }, (_, i) => ({
        id: i,
        x: (Math.random() - 0.5) * 420,
        y: -120 - Math.random() * 220,
        rot: Math.random() * 540 - 270,
        color: colors[i % colors.length],
        size: 6 + Math.random() * 7,
      }))
    );
  };

  return (
    <div className="mx-auto flex h-full w-full max-w-3xl flex-col items-center justify-center overflow-y-auto px-4 py-4 text-center no-scrollbar sm:px-6">
      <div className="glass-card relative w-full overflow-hidden rounded-[32px] px-6 py-8 sm:px-10 sm:py-11">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(240,122,168,0.26)_0%,rgba(162,92,235,0.14)_45%,transparent_72%)] blur-2xl"
        />

        {/* Celebratory confetti burst */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-30">
          {confetti.map((c) => (
            <motion.span
              key={c.id}
              initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 1 }}
              animate={{
                x: c.x,
                y: c.y + 320,
                opacity: 0,
                rotate: c.rot,
                scale: 0.4,
              }}
              transition={{ duration: 1.9, ease: [0.16, 1, 0.3, 1] }}
              style={{
                width: c.size,
                height: c.size * 0.65,
                backgroundColor: c.color,
              }}
              className="absolute rounded-[2px]"
            />
          ))}
        </div>

        <div className="relative z-10">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#f2cf91]/40 bg-[#f07aa8]/18 text-[#fae7c3]">
            <Heart
              className={`h-5 w-5 ${answer === 'yes' ? 'fill-[#f07aa8] text-[#f07aa8]' : ''}`}
            />
          </div>

          <p className="mt-4 font-sans text-[10px] tracking-[0.34em] text-[#f2cf91] uppercase">
            {story.finalQuestion.eyebrow}
          </p>

          <AnimatePresence mode="wait">
            {answer !== 'yes' ? (
              <motion.div
                key="asking"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.12] text-[#fff6fa] sm:text-5xl">
                  {story.finalQuestion.question}
                </h2>
                <p className="mx-auto mt-3 max-w-md font-sans text-xs leading-relaxed text-[#fbf3f7]/75 sm:text-sm">
                  {story.finalQuestion.supportingLine}
                </p>

                <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleYes}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#f07aa8] via-[#f4a0bf] to-[#f2cf91] px-7 py-3.5 font-sans text-xs font-semibold tracking-[0.15em] text-[#210929] uppercase shadow-[0_14px_38px_rgba(240,122,168,0.36)] transition hover:brightness-105 active:scale-[0.98] sm:w-auto"
                  >
                    <Heart className="h-4 w-4 fill-current" />
                    <span>{story.finalQuestion.yesButtonLabel}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAnswer('later')}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/18 bg-white/[0.04] px-6 py-3.5 font-sans text-xs font-medium tracking-[0.1em] text-[#fae7c3] transition hover:border-[#f07aa8]/50 sm:w-auto"
                  >
                    <span>{story.finalQuestion.secondaryButtonLabel}</span>
                  </button>
                </div>

                <AnimatePresence>
                  {answer === 'later' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mx-auto mt-5 max-w-md rounded-2xl border border-[#f07aa8]/35 bg-[#f07aa8]/12 p-4"
                    >
                      <p className="font-serif text-xl italic text-[#fff0f6]">
                        {story.finalQuestion.secondaryResponseTitle}
                      </p>
                      <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#fbf3f7]/80">
                        {story.finalQuestion.secondaryResponseMessage}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                key="celebrating"
                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.55 }}
              >
                <h2 className="text-gold-gradient mt-3 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
                  {story.finalQuestion.yesCelebrationTitle}
                </h2>
                <p className="mx-auto mt-2.5 max-w-md font-sans text-xs leading-relaxed text-[#fbf3f7]/82 sm:text-sm">
                  {story.finalQuestion.yesCelebrationMessage}
                </p>

                <div className="paper-texture relative mx-auto mt-5 max-w-md overflow-hidden rounded-2xl border border-[#e3b2c4] p-5 text-left text-[#2b1829] shadow-2xl">
                  <div className="flex items-center justify-between border-b border-dashed border-[#c97a9f]/45 pb-2.5">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.22em] text-[#9b3265] uppercase">
                      <Ticket className="h-3.5 w-3.5" />
                      <span>Admit Two · Keepsake Pass</span>
                    </span>
                    <span className="font-typewriter text-[10px] font-bold text-[#6c4d66]">
                      {story.finalQuestion.ticket.code}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl font-semibold italic text-[#2b1829]">
                    {story.finalQuestion.ticket.eventTitle}
                  </h3>

                  <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs">
                    <div>
                      <p className="text-[9px] tracking-[0.2em] text-[#8a4d6d] uppercase">Date</p>
                      <p className="font-serif text-base font-medium">
                        {story.finalQuestion.ticket.dateText}
                      </p>
                    </div>
                    <div>
                      <p className="text-[9px] tracking-[0.2em] text-[#8a4d6d] uppercase">Time</p>
                      <p className="font-serif text-base font-medium">
                        {story.finalQuestion.ticket.timeText}
                      </p>
                    </div>
                  </div>

                  <p className="mt-2.5 font-serif text-sm italic text-[#6d385a]">
                    {story.finalQuestion.ticket.locationText}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => downloadDateTicket(story)}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#f07aa8] to-[#f2cf91] px-5 py-2.5 font-sans text-xs font-semibold tracking-[0.12em] text-[#210929] uppercase shadow-lg"
                  >
                    <Download className="h-4 w-4" />
                    <span>Save Ticket PNG</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 border-t border-white/10 pt-4">
            <span className="inline-flex items-center gap-1.5 font-serif text-sm italic text-[#f7bdd4]/85">
              <Sparkles className="h-3.5 w-3.5 text-[#f2cf91]" />
              For {story.meta.partnerName} · {story.meta.yearReviewed} → {story.meta.nextYear}
            </span>
            <button
              type="button"
              onClick={onReplayEnvelope}
              className="inline-flex items-center gap-1 text-[10px] tracking-[0.16em] text-[#fae7c3]/75 uppercase underline underline-offset-4 hover:text-[#fae7c3]"
            >
              <MailOpen className="h-3 w-3" />
              <span>Replay Envelope</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
