import React, { useEffect, useRef } from 'react';

interface AmbientBackdropProps {
  intensity?: 'subtle' | 'rich';
}

export const AmbientBackdrop: React.FC<AmbientBackdropProps> = ({ intensity = 'subtle' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const count = intensity === 'rich' ? 68 : 42;
    const particles = Array.from({ length: count }, () => {
      const pick = Math.random();
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.1 + 0.55,
        vx: (Math.random() - 0.5) * 0.16,
        vy: -Math.random() * 0.24 - 0.05,
        alpha: Math.random() * 0.55 + 0.16,
        phase: Math.random() * Math.PI * 2,
        tone: pick > 0.6 ? 'rose' : pick > 0.32 ? 'gold' : 'violet',
      };
    });

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -10) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
        }
        const twinkle = 0.6 + 0.4 * Math.sin(time * 0.0015 + p.phase);
        const a = p.alpha * twinkle;

        const rgb =
          p.tone === 'rose'
            ? '244, 134, 178'
            : p.tone === 'violet'
              ? '185, 130, 245'
              : '245, 210, 145';

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${a})`;
        ctx.fill();

        if (p.r > 1.6) {
          const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5.2);
          glow.addColorStop(0, `rgba(${rgb}, ${a * 0.32})`);
          glow.addColorStop(1, 'transparent');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 5.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
    };
  }, [intensity]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-90"
      />
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-[1] opacity-[0.04]"
      />
    </>
  );
};
