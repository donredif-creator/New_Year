import React from 'react';
import {
  CalendarHeart,
  Clock,
  Feather,
  Film,
  Heart,
  MailOpen,
  SlidersHorizontal,
  Sparkles,
  Volume2,
  VolumeX,
  Disc3,
} from 'lucide-react';

export type NavSectionId =
  | 'timeline'
  | 'wrapped'
  | 'montage'
  | 'cards'
  | 'letter'
  | 'countdown'
  | 'finale'
  | 'question';

interface FloatingNavProps {
  activeSection: NavSectionId;
  musicPlaying: boolean;
  onToggleMusic: () => void;
  onReplayEnvelope: () => void;
  enableEditor: boolean;
  onOpenEditor: () => void;
  progress: number;
  countdownEnabled: boolean;
  favoriteCount: number;
  coupleMonogram: string;
}

const NAV_ITEMS: { id: NavSectionId; label: string; icon: React.ReactNode }[] = [
  { id: 'timeline', label: 'Timeline', icon: <CalendarHeart className="h-4 w-4" /> },
  { id: 'wrapped', label: 'Wrapped', icon: <Disc3 className="h-4 w-4" /> },
  { id: 'montage', label: 'Reel', icon: <Film className="h-4 w-4" /> },
  { id: 'cards', label: 'Cards', icon: <Heart className="h-4 w-4" /> },
  { id: 'letter', label: 'Letter', icon: <Feather className="h-4 w-4" /> },
  { id: 'countdown', label: 'IST', icon: <Clock className="h-4 w-4" /> },
  { id: 'finale', label: '2027', icon: <Sparkles className="h-4 w-4" /> },
];

export const FloatingNav: React.FC<FloatingNavProps> = ({
  activeSection,
  musicPlaying,
  onToggleMusic,
  onReplayEnvelope,
  enableEditor,
  onOpenEditor,
  progress,
  countdownEnabled,
  favoriteCount,
  coupleMonogram,
}) => {
  const items = countdownEnabled
    ? NAV_ITEMS
    : NAV_ITEMS.filter((item) => item.id !== 'countdown');

  const scrollTo = (id: NavSectionId) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Subtle Top Glass Header + Progress Thread */}
      <header className="pt-safe fixed inset-x-0 top-0 z-40">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={onReplayEnvelope}
            title="Replay animated envelope"
            className="glass-card inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] tracking-[0.2em] text-[#f5e2bf] uppercase transition hover:border-[#e6c38d]/40"
          >
            <MailOpen className="h-3.5 w-3.5 text-[#e6c38d]" />
            <span className="font-serif text-xs font-semibold tracking-[0.14em]">{coupleMonogram}</span>
          </button>

          <div className="flex items-center gap-2">
            {favoriteCount > 0 && (
              <div className="glass-card hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] text-[#f5d2d6] sm:inline-flex">
                <Heart className="h-3 w-3 fill-[#d8929b] text-[#d8929b]" />
                <span>{favoriteCount} saved</span>
              </div>
            )}

            <button
              type="button"
              onClick={onToggleMusic}
              aria-label={musicPlaying ? 'Mute ambient music' : 'Play ambient music'}
              className="glass-card inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] text-[#f5e2bf] transition hover:border-[#e6c38d]/45"
            >
              {musicPlaying ? (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-[#e6c38d]" />
                  <span className="hidden sm:inline">Sound On</span>
                  <span className="flex h-3 items-end gap-[2px]">
                    <span className="h-2 w-[2px] animate-pulse rounded-full bg-[#e6c38d]" />
                    <span className="h-3 w-[2px] animate-pulse rounded-full bg-[#d8929b] [animation-delay:150ms]" />
                    <span className="h-1.5 w-[2px] animate-pulse rounded-full bg-[#e6c38d] [animation-delay:300ms]" />
                  </span>
                </>
              ) : (
                <>
                  <VolumeX className="h-3.5 w-3.5 text-[#f5eee6]/65" />
                  <span className="hidden text-[#f5eee6]/75 sm:inline">Music</span>
                </>
              )}
            </button>

            {enableEditor && (
              <button
                type="button"
                onClick={onOpenEditor}
                aria-label="Customize story content"
                title="Customize names, letter & media"
                className="glass-card inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] text-[#f5e2bf] transition hover:border-[#e6c38d]/50"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#e6c38d]" />
                <span className="hidden sm:inline">Customize</span>
              </button>
            )}
          </div>
        </div>

        {/* Hairline reading progress bar */}
        <div className="h-[2px] w-full bg-white/[0.04]">
          <div
            className="h-full bg-gradient-to-r from-[#d8929b] via-[#e6c38d] to-[#f5e2bf] transition-[width] duration-150"
            style={{ width: `${Math.min(100, Math.max(0, progress * 100))}%` }}
          />
        </div>
      </header>

      {/* Bottom Floating Chapter Dock (mobile-first!) */}
      <nav
        aria-label="Chapters"
        className="pb-safe pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 pb-3 sm:pb-5"
      >
        <div className="glass-card pointer-events-auto flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full px-2 py-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.65)] no-scrollbar sm:gap-1 sm:px-3">
          {items.map((item) => {
            const isActive =
              activeSection === item.id ||
              (item.id === 'finale' && activeSection === 'question');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`relative flex shrink-0 flex-col items-center gap-0.5 rounded-full px-2.5 py-1.5 text-[10px] transition sm:flex-row sm:gap-1.5 sm:px-3.5 sm:py-2 sm:text-[11px] ${
                  isActive
                    ? 'bg-[#e6c38d]/18 text-[#f7e5c3]'
                    : 'text-[#f5eee6]/60 hover:text-[#f5eee6]'
                }`}
              >
                <span className={isActive ? 'text-[#e6c38d]' : ''}>{item.icon}</span>
                <span className="font-medium tracking-[0.04em]">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
