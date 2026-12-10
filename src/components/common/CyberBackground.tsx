import { useEffect, useRef } from 'react';
import { useIsMobile } from '../../hooks/useIsMobile';
import { usePointerFine } from '../../hooks/usePointerFine';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  color: string;
}

const PARTICLE_COLORS = [
  'rgba(0, 240, 255,',
  'rgba(168, 85, 247,',
  'rgba(59, 130, 246,',
  'rgba(236, 72, 153,',
];

export function CyberBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile(768);
  const isPointerFine = usePointerFine();

  // Lightweight particle canvas (pauses when tab is hidden or reducedMotion is active)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const count = isMobile ? 16 : 40;
    const particles: Particle[] = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.24,
      vy: (Math.random() - 0.5) * 0.24,
      radius: 1.1 + (idx % 3) * 0.65,
      alpha: 0.35 + (idx % 4) * 0.12,
      color: PARTICLE_COLORS[idx % PARTICLE_COLORS.length],
    }));

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color} ${p.alpha})`;
        ctx.fill();
      }
    };

    drawFrame();

    const startLoop = () => {
      if (reducedMotion || document.visibilityState === 'hidden') return;
      const animate = () => {
        drawFrame();
        animationFrameId = window.requestAnimationFrame(animate);
      };
      animationFrameId = window.requestAnimationFrame(animate);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        if (animationFrameId) {
          window.cancelAnimationFrame(animationFrameId);
          animationFrameId = 0;
        }
      } else if (!animationFrameId) {
        startLoop();
      }
    };

    startLoop();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, [isMobile, reducedMotion]);

  // Subtle background depth parallax from pointer without React state re-renders
  useEffect(() => {
    const layer = parallaxRef.current;
    if (!layer || reducedMotion || isMobile || !isPointerFine) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      targetX = nx * -18;
      targetY = ny * -14;

      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          layer.style.transform = `translate3d(${targetX.toFixed(1)}px, ${targetY.toFixed(1)}px, 0)`;
          rafId = 0;
        });
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
      layer.style.transform = '';
    };
  }, [isMobile, isPointerFine, reducedMotion]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Deep animated cyber gradient base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(14, 24, 58, 0.85) 0%, rgba(3, 5, 12, 1) 70%)',
        }}
      />

      {/* Slowly drifting cyber grid */}
      <div
        className={`cyber-grid-pattern absolute inset-0 opacity-55 ${
          !reducedMotion && !isMobile ? 'cyber-grid-drift' : ''
        }`}
      />

      {/* Parallax ambient neon orbs and light beams */}
      <div
        ref={parallaxRef}
        className="absolute -inset-8 transition-transform duration-300 ease-out will-change-transform"
      >
        {/* Multi-layered blurred light sources */}
        <div className="absolute top-[8%] left-[10%] h-80 w-80 rounded-full bg-cyan-500/12 blur-[110px] sm:h-[26rem] sm:w-[26rem]" />
        <div className="absolute top-[18%] right-[8%] h-80 w-80 rounded-full bg-purple-600/14 blur-[120px] sm:h-[28rem] sm:w-[28rem]" />
        <div className="absolute bottom-[10%] left-[42%] h-72 w-72 rounded-full bg-pink-500/8 blur-[120px] sm:h-96 sm:w-96" />

        {/* Animated light beams (desktop only) */}
        {!isMobile ? (
          <>
            <div
              className={`absolute -top-24 left-[18%] h-[36rem] w-44 rounded-full bg-gradient-to-b from-cyan-400/12 via-blue-500/5 to-transparent blur-3xl ${
                !reducedMotion ? 'cyber-beam-left' : ''
              }`}
            />
            <div
              className={`absolute -top-20 right-[16%] h-[38rem] w-48 rounded-full bg-gradient-to-b from-purple-400/12 via-pink-500/5 to-transparent blur-3xl ${
                !reducedMotion ? 'cyber-beam-right' : ''
              }`}
            />
          </>
        ) : null}
      </div>

      {/* Particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 opacity-85" />

      {/* Very subtle scanline overlay */}
      <div className="cyber-scanlines absolute inset-0 opacity-60" />
    </div>
  );
}
