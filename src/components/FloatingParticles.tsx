import { useEffect, useRef } from 'react';

interface FloatingParticlesProps {
  variant: 'dust' | 'petals';
  paused: boolean;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  angle: number;
  spin: number;
  swayOffset: number;
}

export function FloatingParticles({ variant, paused, className = '' }: FloatingParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];

    const buildParticles = () => {
      const isCompact = window.innerWidth < 768;
      const count =
        variant === 'dust' ? (isCompact ? 16 : 34) : isCompact ? 9 : 18;

      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: variant === 'dust' ? (Math.random() - 0.35) * 0.22 : (Math.random() - 0.5) * 0.32,
        vy: variant === 'dust' ? -(0.08 + Math.random() * 0.18) : 0.25 + Math.random() * 0.35,
        size: variant === 'dust' ? 1.2 + Math.random() * 2.2 : 5 + Math.random() * 6,
        alpha: variant === 'dust' ? 0.16 + Math.random() * 0.36 : 0.24 + Math.random() * 0.3,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.012,
        swayOffset: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles();
    };

    const drawFrame = (time: number, advance: boolean) => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (advance) {
          p.x += p.vx + Math.sin(time * 0.0008 + p.swayOffset) * (variant === 'petals' ? 0.28 : 0.08);
          p.y += p.vy;
          p.angle += p.spin;

          if (p.y < -20) p.y = height + 20;
          if (p.y > height + 20) p.y = -20;
          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.globalAlpha = p.alpha;

        if (variant === 'dust') {
          const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 2.1);
          glow.addColorStop(0, 'rgba(248, 232, 206, 0.95)');
          glow.addColorStop(1, 'rgba(248, 232, 206, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 2.1, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.rotate(p.angle);
          ctx.fillStyle = '#C58F91';
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }
    };

    resize();
    drawFrame(0, false);

    if (!paused) {
      const loop = (now: number) => {
        drawFrame(now, true);
        frameId = window.requestAnimationFrame(loop);
      };
      frameId = window.requestAnimationFrame(loop);
    }

    window.addEventListener('resize', resize, { passive: true });
    return () => {
      window.removeEventListener('resize', resize);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [variant, paused]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
