import React, { useEffect, useRef, useState } from 'react';
import { Clock, Eye, Sparkles } from 'lucide-react';
import { StoryConfig } from '../types';
import { getISTCountdown, pad2 } from '../utils/istTime';

interface CountdownSectionProps {
  story: StoryConfig;
  onTriggerFinale: () => void;
}

export const CountdownSection: React.FC<CountdownSectionProps> = ({
  story,
  onTriggerFinale,
}) => {
  const [state, setState] = useState(() => getISTCountdown(story.countdown.targetIsoIST));
  const triggeredRef = useRef(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      const next = getISTCountdown(story.countdown.targetIsoIST);
      setState(next);
      if (next.isPastMidnight && !triggeredRef.current) {
        triggeredRef.current = true;
        onTriggerFinale();
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [story.countdown.targetIsoIST, onTriggerFinale]);

  const tiles =
    state.days > 0
      ? [
          { label: 'Days', value: pad2(state.days) },
          { label: 'Hours', value: pad2(state.hours) },
          { label: 'Minutes', value: pad2(state.minutes) },
          { label: 'Seconds', value: pad2(state.seconds) },
        ]
      : [
          { label: 'Hours', value: pad2(state.hours) },
          { label: 'Minutes', value: pad2(state.minutes) },
          { label: 'Seconds', value: pad2(state.seconds) },
        ];

  return (
    <div className="mx-auto flex h-full w-full max-w-3xl flex-col items-center justify-center overflow-y-auto px-4 py-4 no-scrollbar sm:px-6">
      <div className="glass-card relative w-full overflow-hidden rounded-[32px] px-6 py-10 text-center sm:px-10 sm:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(240,122,168,0.28)_0%,rgba(145,78,210,0.16)_50%,transparent_75%)] blur-2xl"
        />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#f2cf91]/35 bg-[#f07aa8]/14 px-4 py-1.5 font-sans text-[10px] tracking-[0.22em] text-[#fae7c3] uppercase">
            <Clock className="h-3.5 w-3.5 text-[#f07aa8]" />
            <span>
              {state.istDateString} · {state.istClockString} IST
            </span>
          </div>

          <p className="mt-5 font-sans text-[10px] tracking-[0.32em] text-[#f2cf91] uppercase">
            {state.isPastMidnight ? story.countdown.postMidnightEyebrow : story.countdown.eyebrow}
          </p>

          <h2 className="mt-2 font-serif text-4xl font-medium text-[#fff6fa] sm:text-5xl">
            {state.isPastMidnight ? story.countdown.postMidnightTitle : story.countdown.title}
          </h2>

          <p className="mx-auto mt-3 max-w-md font-sans text-xs leading-relaxed text-[#fbf3f7]/75 sm:text-sm">
            {state.isPastMidnight
              ? story.countdown.postMidnightSubtitle
              : story.countdown.subtitle}
          </p>

          {!state.isPastMidnight ? (
            <div
              className={`mx-auto mt-8 grid max-w-lg gap-3 sm:gap-4 ${
                tiles.length === 4 ? 'grid-cols-4' : 'grid-cols-3'
              }`}
            >
              {tiles.map((tile) => (
                <div
                  key={tile.label}
                  className="rounded-2xl border border-[#f07aa8]/30 bg-[#130820]/75 px-2 py-5 shadow-inner sm:px-4 sm:py-6"
                >
                  <p className="tabular-nums font-serif text-4xl font-semibold leading-none text-[#fae7c3] sm:text-6xl">
                    {tile.value}
                  </p>
                  <p className="mt-2 font-sans text-[9px] tracking-[0.22em] text-[#f7bdd4]/80 uppercase sm:text-[10px]">
                    {tile.label}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="mx-auto mt-8 inline-flex items-center gap-3 rounded-2xl border border-[#f2cf91]/40 bg-[#f07aa8]/18 px-6 py-4">
              <Sparkles className="h-5 w-5 text-[#f2cf91]" />
              <span className="font-serif text-2xl italic text-[#fff4fa]">
                Day {state.daysInNewYear} of Our {story.meta.nextYear}
              </span>
              <Sparkles className="h-5 w-5 text-[#f2cf91]" />
            </div>
          )}

          <div className="mt-8">
            <button
              type="button"
              onClick={onTriggerFinale}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#f07aa8] via-[#f49ebd] to-[#f2cf91] px-6 py-3 font-sans text-xs font-semibold tracking-[0.14em] text-[#210929] uppercase shadow-[0_10px_30px_rgba(240,122,168,0.34)] transition hover:brightness-105"
            >
              <Eye className="h-4 w-4" />
              <span>
                {state.isPastMidnight ? 'Open Fireworks Finale' : 'Preview Midnight Finale'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
