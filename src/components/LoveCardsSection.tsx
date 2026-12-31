import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Gift,
  Heart,
  RotateCcw,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import { LoveCard, StoryConfig } from '../types';

interface LoveCardsSectionProps {
  story: StoryConfig;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
}

type CategoryFilter = 'All' | LoveCard['category'];

export const LoveCardsSection: React.FC<LoveCardsSectionProps> = ({
  story,
  favorites,
  onToggleFavorite,
}) => {
  const [mode, setMode] = useState<'deck' | 'scratch'>('deck');
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [deckIndex, setDeckIndex] = useState(0);

  // Scratch card state
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const [revealed, setRevealed] = useState(false);

  const categories: CategoryFilter[] = [
    'All',
    'Little Things',
    'Why You',
    'Open When...',
    'Late Night',
    'Our Future',
  ];

  const filteredCards = useMemo(
    () =>
      category === 'All'
        ? story.loveCards.cards
        : story.loveCards.cards.filter((c) => c.category === category),
    [story.loveCards.cards, category]
  );

  useEffect(() => {
    setDeckIndex(0);
  }, [category]);

  const paintFoil = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    ctx.globalCompositeOperation = 'source-over';
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#c88c5f');
    grad.addColorStop(0.28, '#f7dfb0');
    grad.addColorStop(0.55, '#e89bb8');
    grad.addColorStop(0.82, '#f5d99e');
    grad.addColorStop(1, '#b57b50');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(255, 248, 250, 0.28)';
    ctx.lineWidth = 2;
    for (let i = -h; i < w + h; i += 24) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i - h * 0.6, h);
      ctx.stroke();
    }

    ctx.fillStyle = '#331433';
    ctx.textAlign = 'center';
    ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('SCRATCH HERE TO REVEAL', w / 2, h / 2 - 4);
    ctx.font = 'italic 23px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('A secret 2027 rose-gold promise waits underneath', w / 2, h / 2 + 28);
  };

  useEffect(() => {
    if (mode === 'scratch' && !revealed) {
      window.setTimeout(paintFoil, 40);
    }
  }, [mode, revealed]);

  const scratchAt = (clientX: number, clientY: number) => {
    if (revealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 40, 0, Math.PI * 2);
    ctx.fill();

    if (Math.random() > 0.72) {
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let transparent = 0;
      const step = 32;
      for (let i = 3; i < pixels.length; i += 4 * step) {
        if (pixels[i] < 120) transparent += 1;
      }
      if (transparent / (pixels.length / (4 * step)) > 0.4) {
        setRevealed(true);
      }
    }
  };

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const pickRandom = () => {
    if (filteredCards.length === 0) return;
    const randIdx = Math.floor(Math.random() * filteredCards.length);
    const chosen = filteredCards[randIdx];
    setMode('deck');
    setDeckIndex(randIdx);
    setFlippedIds((prev) => (prev.includes(chosen.id) ? prev : [...prev, chosen.id]));
  };

  const activeCard = filteredCards[deckIndex];
  const isFlipped = activeCard ? flippedIds.includes(activeCard.id) : false;
  const isFav = activeCard ? favorites.includes(activeCard.id) : false;

  return (
    <div className="mx-auto flex h-full w-full max-w-3xl flex-col items-center justify-center overflow-y-auto px-4 py-3 no-scrollbar sm:px-6">
      <div className="text-center">
        <p className="font-sans text-[10px] tracking-[0.3em] text-[#f2cf91] uppercase">
          {story.loveCards.eyebrow}
        </p>
        <h2 className="mt-1 font-serif text-3xl font-medium text-[#fff6fa] sm:text-4xl">
          {story.loveCards.title}
        </h2>
      </div>

      {/* Mode Switch */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <div className="glass-card inline-flex rounded-full p-1">
          <button
            type="button"
            onClick={() => setMode('deck')}
            className={`rounded-full px-4 py-1.5 text-[11px] font-medium transition ${
              mode === 'deck'
                ? 'bg-gradient-to-r from-[#f07aa8] to-[#f2cf91] text-[#210929]'
                : 'text-[#fae7c3]/75'
            }`}
          >
            Love Card Deck
          </button>
          <button
            type="button"
            onClick={() => setMode('scratch')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[11px] font-medium transition ${
              mode === 'scratch'
                ? 'bg-gradient-to-r from-[#f07aa8] to-[#f2cf91] text-[#210929]'
                : 'text-[#fae7c3]/75'
            }`}
          >
            <Gift className="h-3.5 w-3.5" />
            <span>Secret Voucher</span>
          </button>
        </div>

        {mode === 'deck' && (
          <button
            type="button"
            onClick={pickRandom}
            className="glass-card inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] text-[#f7bdd4] hover:border-[#f07aa8]/50"
          >
            <Shuffle className="h-3.5 w-3.5 text-[#f2cf91]" />
            <span>Surprise me</span>
          </button>
        )}
      </div>

      {mode === 'deck' ? (
        <div className="mt-4 w-full max-w-md">
          {/* Categories */}
          <div className="mb-4 flex gap-1.5 overflow-x-auto pb-1 no-scrollbar sm:justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`shrink-0 rounded-full border px-3 py-1 text-[10px] transition ${
                  category === cat
                    ? 'border-[#f07aa8]/65 bg-[#f07aa8]/22 text-[#fff3f8]'
                    : 'border-white/10 bg-white/[0.03] text-[#fbf3f7]/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {activeCard && (
            <motion.div
              key={activeCard.id}
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.28 }}
              className="perspective-1200 h-[310px] w-full cursor-pointer sm:h-[330px]"
              onClick={() => toggleFlip(activeCard.id)}
            >
              <div
                className={`preserve-3d relative h-full w-full transition-transform duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
              >
                <div className="backface-hidden glass-card absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[28px] p-6">
                  <div className="pointer-events-none absolute inset-3 rounded-[20px] border border-[#f2cf91]/20" />
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="rounded-full bg-[#f07aa8]/20 px-3 py-0.5 text-[10px] tracking-[0.16em] text-[#f7bdd4] uppercase">
                      {activeCard.category}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(activeCard.id);
                      }}
                      className="rounded-full p-1 hover:bg-white/10"
                    >
                      <Heart
                        className={`h-4 w-4 ${
                          isFav ? 'fill-[#f07aa8] text-[#f07aa8]' : 'text-[#fbf3f7]/50'
                        }`}
                      />
                    </button>
                  </div>
                  <p className="relative z-10 my-auto text-center font-serif text-3xl leading-snug text-[#fff6fa]">
                    {activeCard.prompt}
                  </p>
                  <div className="relative z-10 flex items-center justify-center gap-1.5 text-[10px] tracking-[0.24em] text-[#f2cf91] uppercase">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Tap card to flip</span>
                  </div>
                </div>

                <div className="backface-hidden rotate-y-180 paper-texture absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[28px] border border-[#e2b0c2] p-6 text-[#2b1829]">
                  <div className="pointer-events-none absolute inset-3 rounded-[20px] border border-[#d1a158]/30" />
                  <div className="relative z-10 flex items-center justify-between text-[10px] tracking-[0.2em] text-[#9b3d6d] uppercase">
                    <span>{activeCard.category}</span>
                    <Heart className="h-4 w-4 fill-[#d94f8a] text-[#d94f8a]" />
                  </div>
                  <p className="relative z-10 my-auto text-center font-serif text-xl italic leading-relaxed text-[#2b1829] sm:text-2xl">
                    “{activeCard.message}”
                  </p>
                  <p className="relative z-10 text-center font-sans text-[10px] tracking-[0.16em] text-[#7a4b6d] uppercase">
                    {activeCard.subnote || 'Tap again to fold'}
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          <div className="mt-4 flex items-center justify-between px-2">
            <button
              type="button"
              onClick={() =>
                setDeckIndex((idx) => (idx - 1 + filteredCards.length) % filteredCards.length)
              }
              className="glass-card inline-flex items-center gap-1 rounded-full px-4 py-2 text-xs text-[#fae7c3]"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Prev</span>
            </button>
            <span className="text-[11px] tracking-[0.2em] text-[#f7bdd4]/70 uppercase">
              {deckIndex + 1} / {filteredCards.length}
            </span>
            <button
              type="button"
              onClick={() => setDeckIndex((idx) => (idx + 1) % filteredCards.length)}
              className="glass-card inline-flex items-center gap-1 rounded-full px-4 py-2 text-xs text-[#fae7c3]"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-6 w-full max-w-lg">
          <div className="mb-2 flex items-center justify-between px-1 text-[11px]">
            <span className="inline-flex items-center gap-1.5 tracking-[0.2em] text-[#f2cf91] uppercase">
              <Gift className="h-3.5 w-3.5 text-[#f07aa8]" />
              <span>{story.loveCards.scratchCard.badge}</span>
            </span>
            {!revealed ? (
              <button
                type="button"
                onClick={() => setRevealed(true)}
                className="text-[#f7bdd4] underline underline-offset-4"
              >
                Reveal now
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setRevealed(false)}
                className="inline-flex items-center gap-1 text-[#fae7c3]"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Re-seal</span>
              </button>
            )}
          </div>

          <div className="relative h-[240px] w-full overflow-hidden rounded-[26px] border border-[#f2cf91]/45 shadow-2xl">
            <div className="paper-texture flex h-full w-full flex-col items-center justify-center px-6 text-center text-[#2b1829]">
              <Sparkles className="h-5 w-5 text-[#d94f8a]" />
              <h4 className="mt-2 font-serif text-3xl font-semibold text-[#2b1829]">
                {story.loveCards.scratchCard.hiddenTitle}
              </h4>
              <p className="mt-2 max-w-sm font-sans text-xs leading-relaxed text-[#613b59] sm:text-sm">
                {story.loveCards.scratchCard.hiddenMessage}
              </p>
              <span className="mt-3 rounded-full border border-[#d94f8a]/35 bg-[#d94f8a]/10 px-3 py-0.5 text-[10px] tracking-[0.18em] text-[#9b3265] uppercase">
                {story.loveCards.scratchCard.validUntil}
              </span>
            </div>

            <canvas
              ref={canvasRef}
              width={680}
              height={260}
              onPointerDown={(e) => {
                drawingRef.current = true;
                scratchAt(e.clientX, e.clientY);
              }}
              onPointerMove={(e) => {
                if (!drawingRef.current) return;
                scratchAt(e.clientX, e.clientY);
              }}
              onPointerUp={() => {
                drawingRef.current = false;
              }}
              onPointerLeave={() => {
                drawingRef.current = false;
              }}
              className={`absolute inset-0 h-full w-full touch-none cursor-crosshair transition-opacity duration-700 ${
                revealed ? 'pointer-events-none opacity-0' : 'opacity-100'
              }`}
            />
          </div>
        </div>
      )}
    </div>
  );
};
