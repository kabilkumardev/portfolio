import { useRef, type ReactNode } from 'react';
import { useIsMobile } from '../../hooks/useIsMobile';
import { usePointerFine } from '../../hooks/usePointerFine';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface HudCardProps {
  children: ReactNode;
  className?: string;
  accent?: 'cyan' | 'purple' | 'magenta' | 'blue';
  tilt3d?: boolean;
}

const BORDER_STYLE = {
  cyan: 'border-cyan-400/25 hover:border-cyan-300/60 shadow-[0_12px_32px_rgba(2,6,23,0.6),0_0_25px_rgba(0,240,255,0.06)] hover:shadow-[0_18px_40px_rgba(2,6,23,0.75),0_0_32px_rgba(0,240,255,0.16)]',
  purple:
    'border-purple-400/25 hover:border-purple-300/60 shadow-[0_12px_32px_rgba(2,6,23,0.6),0_0_25px_rgba(168,85,247,0.08)] hover:shadow-[0_18px_40px_rgba(2,6,23,0.75),0_0_32px_rgba(168,85,247,0.18)]',
  magenta:
    'border-pink-400/25 hover:border-pink-300/60 shadow-[0_12px_32px_rgba(2,6,23,0.6),0_0_25px_rgba(244,63,142,0.07)] hover:shadow-[0_18px_40px_rgba(2,6,23,0.75),0_0_32px_rgba(244,63,142,0.18)]',
  blue: 'border-blue-400/25 hover:border-blue-300/60 shadow-[0_12px_32px_rgba(2,6,23,0.6),0_0_25px_rgba(59,130,246,0.07)] hover:shadow-[0_18px_40px_rgba(2,6,23,0.75),0_0_32px_rgba(59,130,246,0.18)]',
};

const CORNER_COLOR = {
  cyan: 'border-cyan-300',
  purple: 'border-purple-300',
  magenta: 'border-pink-300',
  blue: 'border-blue-300',
};

const SPOTLIGHT_TINT = {
  cyan: 'rgba(0, 240, 255, 0.12)',
  purple: 'rgba(168, 85, 247, 0.13)',
  magenta: 'rgba(244, 63, 142, 0.12)',
  blue: 'rgba(59, 130, 246, 0.12)',
};

export function HudCard({
  children,
  className = '',
  accent = 'cyan',
  tilt3d = true,
}: HudCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const shineRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number>(0);

  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile(768);
  const isPointerFine = usePointerFine();
  const interactiveEnabled = tilt3d && !reducedMotion && !isMobile && isPointerFine;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactiveEnabled) return;
    const card = cardRef.current;
    const shine = shineRef.current;
    if (!card || !shine) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;

    const rotateY = px * 7; // max +/- 3.5deg
    const rotateX = py * -7;

    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
      shine.style.opacity = '1';
      shine.style.background = `radial-gradient(280px circle at ${x.toFixed(0)}px ${y.toFixed(0)}px, ${SPOTLIGHT_TINT[accent]}, transparent 70%)`;
    });
  };

  const handlePointerLeave = () => {
    const card = cardRef.current;
    const shine = shineRef.current;
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (card) {
      card.style.transform = '';
    }
    if (shine) {
      shine.style.opacity = '0';
    }
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative overflow-hidden rounded-xl border bg-gradient-to-br from-[#0d1530]/85 via-[#090f24]/88 to-[#060a18]/92 backdrop-blur-md transition-[border-color,box-shadow,transform] duration-200 ease-out will-change-transform ${BORDER_STYLE[accent]} ${className}`}
    >
      {/* Top glass reflection edge */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />

      {/* Interactive cursor reflective spotlight */}
      <div
        ref={shineRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
      />

      {/* HUD Corner Brackets */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 left-0 z-10 h-2.5 w-2.5 rounded-tl border-t-2 border-l-2 ${CORNER_COLOR[accent]}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-0 bottom-0 z-10 h-2.5 w-2.5 rounded-br border-r-2 border-b-2 ${CORNER_COLOR[accent]}`}
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
