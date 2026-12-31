import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, Pause, Play, Send, Sparkles } from 'lucide-react';
import { StoryConfig } from '../types';
import { soundEngine } from '../utils/audio';

interface FireworksFinaleSectionProps {
  story: StoryConfig;
  finaleBurstTrigger: number;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  shape: 'sphere' | 'heart' | 'ring' | 'willow';
  trail: { x: number; y: number }[];
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
  gravity: number;
  flicker: boolean;
}

interface Lantern {
  id: number;
  text: string;
  leftPct: number;
  driftPx: number;
  durationSec: number;
}

const PALETTES = [
  ['#f7a4c6', '#f07aa8', '#fae7c3'], // Rose pink & champagne
  ['#d8a2f7', '#a864e0', '#f7bdd4'], // Amethyst purple & blush
  ['#fff4dc', '#f2cf91', '#f07aa8'], // Champagne gold & rose
  ['#f7bdd4', '#e05fa0', '#c492f0'], // Velvet magenta & violet
  ['#fae7c3', '#f2cf91', '#d8a2f7'], // Gold & twilight lavender
];

export const FireworksFinaleSection: React.FC<FireworksFinaleSectionProps> = ({
  story,
  finaleBurstTrigger,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rocketsRef = useRef<Rocket[]>([]);
  const sparksRef = useRef<Spark[]>([]);
  const flashRef = useRef(0);
  const flashColorRef = useRef('#f07aa8');
  const [autoShow, setAutoShow] = useState(true);
  const [wishText, setWishText] = useState('');
  const [lanterns, setLanterns] = useState<Lantern[]>([]);

  const launchRocket = useCallback(
    (targetXRatio?: number, targetYRatio?: number, forcedShape?: Rocket['shape']) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w === 0 || h === 0) return;

      const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];
      const color = palette[Math.floor(Math.random() * palette.length)];
      const tx = targetXRatio !== undefined ? targetXRatio * w : w * (0.14 + Math.random() * 0.72);
      const ty = targetYRatio !== undefined ? targetYRatio * h : h * (0.16 + Math.random() * 0.34);
      const startX = tx + (Math.random() - 0.5) * 80;

      const shapes: Rocket['shape'][] = ['sphere', 'willow', 'ring', 'heart'];
      const shape =
        forcedShape || (Math.random() > 0.68 ? 'heart' : shapes[Math.floor(Math.random() * 3)]);

      rocketsRef.current.push({
        x: startX,
        y: h + 10,
        vx: (tx - startX) / 40,
        vy: -Math.sqrt(2 * 0.16 * (h - ty)) - 1.1,
        targetY: ty,
        color,
        shape,
        trail: [],
      });
    },
    []
  );

  const explode = useCallback((r: Rocket) => {
    const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];
    flashRef.current = 0.24;
    flashColorRef.current = r.color;
    soundEngine.playFireworkPop(r.shape !== 'heart');

    if (r.shape === 'heart') {
      const count = 64;
      for (let i = 0; i < count; i += 1) {
        const t = (i / count) * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(
          13 * Math.cos(t) -
          5 * Math.cos(2 * t) -
          2 * Math.cos(3 * t) -
          Math.cos(4 * t)
        );
        const speed = 0.22 + Math.random() * 0.04;
        sparksRef.current.push({
          x: r.x,
          y: r.y,
          vx: hx * speed,
          vy: hy * speed,
          alpha: 1,
          decay: 0.0082 + Math.random() * 0.004,
          color: i % 2 === 0 ? '#f486b5' : '#fae7c3',
          size: 2.3 + Math.random() * 1.1,
          gravity: 0.025,
          flicker: true,
        });
      }
      return;
    }

    if (r.shape === 'ring') {
      const count = 52;
      for (let i = 0; i < count; i += 1) {
        const a = (i / count) * Math.PI * 2;
        const speed = 3.2 + Math.random() * 0.5;
        sparksRef.current.push({
          x: r.x,
          y: r.y,
          vx: Math.cos(a) * speed,
          vy: Math.sin(a) * speed,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.004,
          color: i % 3 === 0 ? '#fff4e0' : r.color,
          size: 2.1,
          gravity: 0.04,
          flicker: false,
        });
      }
      return;
    }

    const count = r.shape === 'willow' ? 86 : 66;
    for (let i = 0; i < count; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const speed =
        r.shape === 'willow' ? 1.4 + Math.random() * 3.1 : 1.8 + Math.random() * 3.9;
      sparksRef.current.push({
        x: r.x,
        y: r.y,
        vx: Math.cos(a) * speed,
        vy: Math.sin(a) * speed,
        alpha: 1,
        decay:
          r.shape === 'willow'
            ? 0.0068 + Math.random() * 0.004
            : 0.01 + Math.random() * 0.006,
        color: palette[i % palette.length],
        size: r.shape === 'willow' ? 1.8 : 1.9 + Math.random() * 1.2,
        gravity: r.shape === 'willow' ? 0.08 : 0.052,
        flicker: Math.random() > 0.45,
      });
    }
  }, []);

  const launchGrandBarrage = useCallback(() => {
    [0.2, 0.35, 0.5, 0.65, 0.8].forEach((x, idx) => {
      window.setTimeout(() => {
        launchRocket(x, 0.2 + (idx % 2) * 0.12, idx === 2 ? 'heart' : undefined);
      }, idx * 230);
    });
    window.setTimeout(() => launchRocket(0.5, 0.22, 'heart'), 1400);
  }, [launchRocket]);

  // Launch welcome burst on mount & whenever triggered
  useEffect(() => {
    launchGrandBarrage();
  }, [finaleBurstTrigger, launchGrandBarrage]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, rect.width * dpr);
      canvas.height = Math.max(1, rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let lastAutoLaunch = 0;

    const loop = (time: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;

      ctx.fillStyle = 'rgba(15, 7, 25, 0.22)';
      ctx.fillRect(0, 0, w, h);

      if (flashRef.current > 0.005) {
        const g = ctx.createRadialGradient(w * 0.5, h * 0.3, 10, w * 0.5, h * 0.3, w * 0.65);
        g.addColorStop(0, flashColorRef.current);
        g.addColorStop(1, 'transparent');
        ctx.save();
        ctx.globalAlpha = flashRef.current * 0.34;
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
        flashRef.current *= 0.9;
      }

      if (autoShow && time - lastAutoLaunch > 1100 + Math.random() * 500) {
        launchRocket();
        lastAutoLaunch = time;
      }

      for (let i = rocketsRef.current.length - 1; i >= 0; i -= 1) {
        const r = rocketsRef.current[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 9) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.16;

        ctx.beginPath();
        r.trail.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.strokeStyle = 'rgba(250, 224, 185, 0.65)';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#fff5e5';
        ctx.fill();

        if (r.vy >= 0 || r.y <= r.targetY) {
          explode(r);
          rocketsRef.current.splice(i, 1);
        }
      }

      for (let i = sparksRef.current.length - 1; i >= 0; i -= 1) {
        const s = sparksRef.current[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.985;
        s.vy = s.vy * 0.985 + s.gravity;
        s.alpha -= s.decay;

        if (s.alpha <= 0) {
          sparksRef.current.splice(i, 1);
          continue;
        }

        const flicker = s.flicker && Math.random() > 0.72 ? 0.4 : 1;
        ctx.save();
        ctx.globalAlpha = Math.max(0, s.alpha * flicker);
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
    };
  }, [autoShow, explode, launchRocket]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xRatio = (e.clientX - rect.left) / rect.width;
    const yRatio = Math.min(0.68, Math.max(0.1, (e.clientY - rect.top) / rect.height));
    launchRocket(xRatio, yRatio);
  };

  const handleReleaseLantern = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = wishText.trim();
    if (!trimmed) return;
    const newLantern: Lantern = {
      id: Date.now() + Math.random(),
      text: trimmed,
      leftPct: 18 + Math.random() * 64,
      driftPx: (Math.random() - 0.5) * 90,
      durationSec: 12 + Math.random() * 4,
    };
    setLanterns((prev) => [...prev, newLantern]);
    setWishText('');
    launchRocket(newLantern.leftPct / 100, 0.28, 'heart');
    window.setTimeout(() => {
      setLanterns((prev) => prev.filter((l) => l.id !== newLantern.id));
    }, 17000);
  };

  return (
    <div className="mx-auto flex h-full w-full max-w-6xl px-3 py-2.5 sm:px-6 sm:py-3">
      <div
        onClick={handleCanvasClick}
        className="relative h-full w-full cursor-crosshair overflow-hidden rounded-[30px] border border-[#f2cf91]/30 bg-[#0f0719] shadow-[0_28px_90px_rgba(6,2,16,0.85)]"
      >
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

        {/* Wish Lanterns */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {lanterns.map((l) => (
            <div
              key={l.id}
              style={
                {
                  left: `${l.leftPct}%`,
                  bottom: '6%',
                  '--drift-x': `${l.driftPx}px`,
                  '--duration': `${l.durationSec}s`,
                } as React.CSSProperties
              }
              className="animate-lantern absolute flex flex-col items-center"
            >
              <div className="h-10 w-8 rounded-t-2xl rounded-b-md border border-[#fae7c3]/80 bg-[radial-gradient(circle_at_50%_65%,#fff5dc_0%,#f59cb8_55%,#8f3790_100%)] shadow-[0_0_28px_rgba(240,122,168,0.85)]" />
              <span className="mt-1.5 max-w-[140px] truncate rounded-full bg-[#1a0a28]/70 px-2.5 py-0.5 font-serif text-xs italic text-[#fff2d4] backdrop-blur-sm">
                {l.text}
              </span>
            </div>
          ))}
        </div>

        <div className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-between px-5 py-6 text-center sm:py-8">
          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                launchGrandBarrage();
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#f2cf91]/45 bg-[#26103b]/75 px-4 py-1.5 text-[11px] font-medium tracking-[0.12em] text-[#fae7c3] uppercase backdrop-blur-md hover:bg-[#f07aa8]/25"
            >
              <Flame className="h-3.5 w-3.5 text-[#f07aa8]" />
              <span>Grand Finale</span>
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setAutoShow((a) => !a);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/18 bg-[#26103b]/70 px-3.5 py-1.5 text-[11px] text-[#f7bdd4] backdrop-blur-md"
            >
              {autoShow ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{autoShow ? 'Pause' : 'Auto'}</span>
            </button>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="my-auto"
          >
            <p className="inline-flex items-center gap-2 font-sans text-[10px] tracking-[0.34em] text-[#fae7c3]/90 uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#f07aa8]" />
              <span>{story.fireworks.eyebrow}</span>
              <Sparkles className="h-3.5 w-3.5 text-[#f07aa8]" />
            </p>
            <h2 className="text-gold-shimmer mt-3 font-serif text-[clamp(2.5rem,8vw,4.8rem)] font-semibold leading-[0.98]">
              {story.fireworks.headline}
            </h2>
            <p className="mx-auto mt-3 max-w-lg font-serif text-lg italic text-[#fff2f7]/92 sm:text-2xl">
              {story.fireworks.subheadline}
            </p>
            <p className="mx-auto mt-2 max-w-md font-sans text-[11px] text-[#f7bdd4]/70">
              {story.fireworks.dedication}
            </p>
          </motion.div>

          <form
            onSubmit={handleReleaseLantern}
            onClick={(e) => e.stopPropagation()}
            className="pointer-events-auto flex w-full max-w-md items-center gap-2 rounded-full border border-[#f2cf91]/35 bg-[#1b0b2c]/82 p-1.5 pl-4 backdrop-blur-md"
          >
            <input
              type="text"
              value={wishText}
              onChange={(e) => setWishText(e.target.value)}
              maxLength={56}
              placeholder={story.fireworks.wishPrompt}
              className="min-w-0 flex-1 bg-transparent font-sans text-xs text-[#fff6fa] placeholder:text-[#f7bdd4]/55 focus:outline-none sm:text-sm"
            />
            <button
              type="submit"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-[#f07aa8] to-[#f2cf91] px-4 py-2 font-sans text-[11px] font-semibold text-[#210929]"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Release</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
