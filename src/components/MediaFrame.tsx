import React, { useEffect, useState } from 'react';
import { Film, ImagePlus, Play } from 'lucide-react';
import { MediaType, TimelineMemory } from '../types';

interface MediaFrameProps {
  mediaType: MediaType;
  mediaSrc: string;
  posterSrc?: string;
  alt: string;
  label?: string;
  monthTag?: string;
  palette: TimelineMemory['palette'];
  showPlaceholderHints?: boolean;
  className?: string;
  kenBurns?: boolean;
  autoPlayVideo?: boolean;
  muted?: boolean;
  controls?: boolean;
}

const MotifArtwork: React.FC<{
  motif: TimelineMemory['palette']['motif'];
  accent: string;
}> = ({ motif, accent }) => {
  switch (motif) {
    case 'stars':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full opacity-75" preserveAspectRatio="xMidYMid slice">
          <circle cx="84" cy="64" r="1.8" fill={accent} opacity="0.9" />
          <circle cx="145" cy="40" r="1.2" fill={accent} opacity="0.65" />
          <circle cx="290" cy="58" r="2.2" fill={accent} opacity="0.95" />
          <circle cx="332" cy="112" r="1.3" fill={accent} opacity="0.7" />
          <circle cx="220" cy="96" r="1" fill={accent} opacity="0.6" />
          <circle cx="62" cy="138" r="1.1" fill={accent} opacity="0.55" />
          <path d="M290 48 L290 68 M280 58 L300 58" stroke={accent} strokeWidth="0.9" opacity="0.8" />
          <path d="M0 248 Q120 205 220 232 T400 220 L400 300 L0 300 Z" fill="rgba(12,8,11,0.45)" />
          <path d="M0 264 Q150 232 280 256 T400 244 L400 300 L0 300 Z" fill="rgba(12,8,11,0.65)" />
        </svg>
      );
    case 'candles':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full opacity-80" preserveAspectRatio="xMidYMid slice">
          <circle cx="160" cy="148" r="68" fill={accent} opacity="0.16" />
          <circle cx="242" cy="162" r="56" fill={accent} opacity="0.14" />
          <circle cx="200" cy="118" r="95" fill={accent} opacity="0.09" />
          <ellipse cx="160" cy="150" rx="5" ry="12" fill={accent} opacity="0.85" />
          <ellipse cx="242" cy="162" rx="4.5" ry="10" fill={accent} opacity="0.8" />
          <rect x="155" y="164" width="10" height="72" rx="2" fill="rgba(255,244,232,0.45)" />
          <rect x="237" y="174" width="10" height="62" rx="2" fill="rgba(255,244,232,0.4)" />
          <path d="M0 236 L400 236 L400 300 L0 300 Z" fill="rgba(12,8,11,0.55)" />
        </svg>
      );
    case 'rain':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full opacity-70" preserveAspectRatio="xMidYMid slice">
          {Array.from({ length: 18 }).map((_, i) => {
            const x = 18 + i * 22;
            const y = (i * 47) % 180;
            return (
              <line
                key={i}
                x1={x}
                y1={y}
                x2={x - 16}
                y2={y + 44}
                stroke={accent}
                strokeWidth="1"
                opacity={0.2 + (i % 4) * 0.14}
              />
            );
          })}
          <circle cx="200" cy="135" r="78" fill="none" stroke={accent} strokeWidth="0.6" opacity="0.22" />
          <circle cx="200" cy="135" r="110" fill="none" stroke={accent} strokeWidth="0.5" opacity="0.14" />
        </svg>
      );
    case 'sun':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full opacity-85" preserveAspectRatio="xMidYMid slice">
          <circle cx="200" cy="168" r="56" fill={accent} opacity="0.72" />
          <circle cx="200" cy="168" r="95" fill={accent} opacity="0.16" />
          <path d="M0 206 Q120 190 220 206 T400 198 L400 300 L0 300 Z" fill="rgba(22,12,12,0.48)" />
          <line x1="120" y1="226" x2="280" y2="226" stroke={accent} strokeWidth="1" opacity="0.35" />
          <line x1="150" y1="240" x2="250" y2="240" stroke={accent} strokeWidth="0.9" opacity="0.25" />
        </svg>
      );
    case 'moon':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full opacity-80" preserveAspectRatio="xMidYMid slice">
          <circle cx="200" cy="112" r="46" fill={accent} opacity="0.82" />
          <circle cx="218" cy="100" r="42" fill="rgba(24,20,38,0.92)" />
          <circle cx="200" cy="112" r="88" fill={accent} opacity="0.09" />
          <circle cx="96" cy="74" r="1.4" fill={accent} opacity="0.7" />
          <circle cx="318" cy="88" r="1.6" fill={accent} opacity="0.8" />
          <path d="M0 240 Q110 218 240 238 T400 228 L400 300 L0 300 Z" fill="rgba(12,8,14,0.58)" />
        </svg>
      );
    case 'lantern':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full opacity-85" preserveAspectRatio="xMidYMid slice">
          {[
            [115, 118, 22],
            [200, 88, 30],
            [286, 134, 20],
            [164, 178, 15],
            [248, 198, 13],
          ].map(([cx, cy, r], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r={r * 2.1} fill={accent} opacity="0.14" />
              <rect
                x={cx - r * 0.52}
                y={cy - r * 0.65}
                width={r * 1.04}
                height={r * 1.3}
                rx={r * 0.25}
                fill={accent}
                opacity="0.76"
              />
            </g>
          ))}
        </svg>
      );
    case 'petals':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full opacity-75" preserveAspectRatio="xMidYMid slice">
          {[
            [90, 92, 18],
            [160, 62, 12],
            [256, 86, 16],
            [316, 146, 14],
            [132, 178, 15],
            [236, 196, 11],
          ].map(([cx, cy, r], i) => (
            <ellipse
              key={i}
              cx={cx}
              cy={cy}
              rx={r}
              ry={r * 0.58}
              transform={`rotate(${i * 35} ${cx} ${cy})`}
              fill={accent}
              opacity={0.28 + (i % 3) * 0.12}
            />
          ))}
        </svg>
      );
    case 'sparks':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full opacity-85" preserveAspectRatio="xMidYMid slice">
          {Array.from({ length: 16 }).map((_, i) => {
            const angle = (i * Math.PI * 2) / 16;
            const len = i % 2 === 0 ? 78 : 48;
            return (
              <line
                key={i}
                x1="200"
                y1="128"
                x2={200 + Math.cos(angle) * len}
                y2={128 + Math.sin(angle) * len}
                stroke={accent}
                strokeWidth={i % 2 === 0 ? 1.4 : 0.9}
                opacity="0.65"
                strokeLinecap="round"
              />
            );
          })}
          <circle cx="200" cy="128" r="105" fill={accent} opacity="0.1" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full opacity-75" preserveAspectRatio="xMidYMid slice">
          <circle cx="200" cy="140" r="88" fill={accent} opacity="0.12" />
          <path d="M0 198 Q100 162 200 186 T400 174 L400 300 L0 300 Z" fill="rgba(12,8,11,0.36)" />
          <path d="M0 228 Q140 202 260 222 T400 212 L400 300 L0 300 Z" fill="rgba(12,8,11,0.58)" />
        </svg>
      );
  }
};

export const MediaFrame: React.FC<MediaFrameProps> = ({
  mediaType,
  mediaSrc,
  posterSrc,
  alt,
  label,
  monthTag,
  palette,
  showPlaceholderHints = true,
  className = '',
  kenBurns = false,
  autoPlayVideo = true,
  muted = true,
  controls = false,
}) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [mediaSrc]);

  const showFallback = !mediaSrc || failed;

  return (
    <div
      className={`relative overflow-hidden bg-[#160f14] ${className}`}
      style={{
        background: `linear-gradient(155deg, ${palette.from} 0%, ${palette.via} 56%, ${palette.to} 100%)`,
      }}
    >
      {!showFallback ? (
        mediaType === 'video' ? (
          <video
            key={mediaSrc}
            src={mediaSrc}
            poster={posterSrc}
            autoPlay={autoPlayVideo}
            loop
            playsInline
            muted={muted}
            controls={controls}
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <img
            key={mediaSrc}
            src={mediaSrc}
            alt={alt}
            loading="lazy"
            onError={() => setFailed(true)}
            className={`h-full w-full object-cover ${kenBurns ? 'animate-ken-burns' : ''}`}
          />
        )
      ) : (
        <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden">
          <div className={`absolute inset-0 ${kenBurns ? 'animate-ken-burns' : ''}`}>
            <MotifArtwork motif={palette.motif} accent={palette.accent} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c080b]/80 via-transparent to-[#0c080b]/25" />

          {/* Subtle vintage frame lines */}
          <div className="pointer-events-none absolute inset-3 rounded-[inherit] border border-[#f5e7d0]/15" />

          <div className="relative z-10 flex flex-col items-center px-5 text-center">
            {monthTag && (
              <span className="mb-1.5 font-sans text-[10px] tracking-[0.32em] text-[#f5e7d0]/75 uppercase">
                {monthTag} · 2026
              </span>
            )}
            {label && (
              <p className="font-serif text-xl italic text-[#faf2e6]/90 sm:text-2xl">
                {label}
              </p>
            )}

            {showPlaceholderHints && (
              <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#e6c38d]/30 bg-[#0c080b]/45 px-3 py-1 text-[10px] tracking-[0.12em] text-[#f0d7ad]/85 backdrop-blur-sm">
                {mediaType === 'video' ? (
                  <>
                    <Film className="h-3 w-3" />
                    <span>Add {mediaSrc.replace('./media/', 'media/')}</span>
                  </>
                ) : (
                  <>
                    <ImagePlus className="h-3 w-3" />
                    <span>Add {mediaSrc.replace('./media/', 'media/')}</span>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Video badge when loaded or preview */}
      {mediaType === 'video' && !controls && (
        <div className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-[#e6c38d]/35 bg-[#0c080b]/60 px-2.5 py-1 text-[10px] font-medium tracking-[0.16em] text-[#f5e2bf] uppercase backdrop-blur-md">
          <Play className="h-2.5 w-2.5 fill-current" />
          <span>Reel</span>
        </div>
      )}

      {/* Subtle warm vignette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c080b]/45 via-transparent to-transparent" />
    </div>
  );
};
