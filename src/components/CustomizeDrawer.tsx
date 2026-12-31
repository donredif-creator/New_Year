import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, RotateCcw, X } from 'lucide-react';
import { StoryConfig } from '../types';

interface CustomizeDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  story: StoryConfig;
  onUpdate: (next: StoryConfig) => void;
  onReset: () => void;
}

export const CustomizeDrawer: React.FC<CustomizeDrawerProps> = ({
  isOpen,
  onClose,
  story,
  onUpdate,
  onReset,
}) => {
  const [copied, setCopied] = useState(false);

  const patchMeta = (field: keyof StoryConfig['meta'], value: string) => {
    onUpdate({
      ...story,
      meta: { ...story.meta, [field]: value },
    });
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(story, null, 2));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col border-l border-[#f2cf91]/25 bg-[#160a24] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <p className="font-sans text-[10px] tracking-[0.26em] text-[#e6c38d] uppercase">
                  Live Personalizer
                </p>
                <h3 className="font-serif text-2xl text-[#fbf3e6]">Customize Your Story</h3>
              </div>
              <button
                type="button"
                aria-label="Close customize drawer"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#f5eee6] hover:border-[#e6c38d]/45"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 text-xs">
              <p className="rounded-xl border border-[#e6c38d]/20 bg-[#e6c38d]/[0.06] p-3 leading-relaxed text-[#f0d7ad]/90">
                Changes preview live and save in your browser. To permanently save for deployment,
                edit <code className="font-typewriter text-[#fff0cc]">src/data/storyData.ts</code>{' '}
                (and set <code className="font-typewriter text-[#fff0cc]">enableEditor: false</code>).
              </p>

              <div className="grid grid-cols-2 gap-3">
                <label className="space-y-1.5">
                  <span className="text-[10px] tracking-[0.18em] text-[#f5eee6]/60 uppercase">
                    Partner Name
                  </span>
                  <input
                    value={story.meta.partnerName}
                    onChange={(e) => {
                      const val = e.target.value;
                      onUpdate({
                        ...story,
                        meta: { ...story.meta, partnerName: val },
                        envelope: { ...story.envelope, recipientLine: `To My Dearest ${val},` },
                        letter: { ...story.letter, salutation: `My dearest ${val},` },
                      });
                    }}
                    className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-[#fbf3e6] focus:border-[#e6c38d]/50 focus:outline-none"
                  />
                </label>

                <label className="space-y-1.5">
                  <span className="text-[10px] tracking-[0.18em] text-[#f5eee6]/60 uppercase">
                    Your Name
                  </span>
                  <input
                    value={story.meta.yourName}
                    onChange={(e) => {
                      const val = e.target.value;
                      onUpdate({
                        ...story,
                        meta: { ...story.meta, yourName: val },
                        letter: { ...story.letter, signature: val },
                      });
                    }}
                    className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-[#fbf3e6] focus:border-[#e6c38d]/50 focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <label className="space-y-1.5">
                  <span className="text-[10px] tracking-[0.18em] text-[#f5eee6]/60 uppercase">
                    Monogram Seal
                  </span>
                  <input
                    value={story.meta.monogram}
                    onChange={(e) => patchMeta('monogram', e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-[#fbf3e6] focus:border-[#e6c38d]/50 focus:outline-none"
                  />
                </label>

                <label className="space-y-1.5">
                  <span className="text-[10px] tracking-[0.18em] text-[#f5eee6]/60 uppercase">
                    Start Date
                  </span>
                  <input
                    type="date"
                    value={story.meta.relationshipStartDate}
                    onChange={(e) => patchMeta('relationshipStartDate', e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-[#fbf3e6] focus:border-[#e6c38d]/50 focus:outline-none"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-[10px] tracking-[0.18em] text-[#f5eee6]/60 uppercase">
                  City / Sky Subtitle
                </span>
                <input
                  value={story.meta.cityLabel}
                  onChange={(e) => patchMeta('cityLabel', e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-[#fbf3e6] focus:border-[#e6c38d]/50 focus:outline-none"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-[10px] tracking-[0.18em] text-[#f5eee6]/60 uppercase">
                  Final Romantic Question
                </span>
                <textarea
                  rows={2}
                  value={story.finalQuestion.question}
                  onChange={(e) =>
                    onUpdate({
                      ...story,
                      finalQuestion: { ...story.finalQuestion, question: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-[#fbf3e6] focus:border-[#e6c38d]/50 focus:outline-none"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-[10px] tracking-[0.18em] text-[#f5eee6]/60 uppercase">
                  Letter First Paragraph
                </span>
                <textarea
                  rows={3}
                  value={story.letter.paragraphs[0] || ''}
                  onChange={(e) => {
                    const updated = [...story.letter.paragraphs];
                    updated[0] = e.target.value;
                    onUpdate({
                      ...story,
                      letter: { ...story.letter, paragraphs: updated },
                    });
                  }}
                  className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 leading-relaxed text-[#fbf3e6] focus:border-[#e6c38d]/50 focus:outline-none"
                />
              </label>

              <div className="space-y-2.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <label className="flex cursor-pointer items-center justify-between">
                  <span className="text-[#fbf3e6]">Show IST Midnight Countdown</span>
                  <input
                    type="checkbox"
                    checked={story.countdown.enabled}
                    onChange={(e) =>
                      onUpdate({
                        ...story,
                        countdown: { ...story.countdown, enabled: e.target.checked },
                      })
                    }
                    className="h-4 w-4 accent-[#e6c38d]"
                  />
                </label>

                <label className="flex cursor-pointer items-center justify-between">
                  <span className="text-[#fbf3e6]">Show “Add media/...” placeholder hints</span>
                  <input
                    type="checkbox"
                    checked={story.showPlaceholderHints}
                    onChange={(e) =>
                      onUpdate({ ...story, showPlaceholderHints: e.target.checked })
                    }
                    className="h-4 w-4 accent-[#e6c38d]"
                  />
                </label>
              </div>
            </div>

            <div className="flex items-center gap-2 border-t border-white/10 px-5 py-4">
              <button
                type="button"
                onClick={handleCopyJson}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#f07aa8] to-[#f2cf91] px-4 py-2.5 font-sans text-xs font-semibold text-[#210929]"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied JSON!' : 'Copy Config JSON'}</span>
              </button>
              <button
                type="button"
                onClick={onReset}
                title="Reset to default placeholders"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 text-xs text-[#f5eee6]/75 hover:border-[#d8929b]/50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
