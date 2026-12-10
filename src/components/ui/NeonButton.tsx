import { useRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { useIsMobile } from '../../hooks/useIsMobile';
import { usePointerFine } from '../../hooks/usePointerFine';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface NeonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  children: ReactNode;
}

export function NeonButton({
  variant = 'primary',
  className = '',
  children,
  disabled,
  ...props
}: NeonButtonProps) {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const rafRef = useRef<number>(0);

  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile(768);
  const isPointerFine = usePointerFine();
  const magneticEnabled = !disabled && !reducedMotion && !isMobile && isPointerFine;

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!magneticEnabled) return;
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 6;

    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
  };

  const handlePointerLeave = () => {
    const btn = btnRef.current;
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (btn) btn.style.transform = '';
  };

  const styles =
    variant === 'primary'
      ? 'bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-500 text-slate-950 font-semibold shadow-[0_0_24px_rgba(0,240,255,0.35)] hover:shadow-[0_0_36px_rgba(0,240,255,0.6),0_0_18px_rgba(168,85,247,0.4)]'
      : variant === 'secondary'
        ? 'border border-cyan-400/45 bg-cyan-400/10 text-cyan-200 hover:bg-cyan-400/20 hover:border-cyan-300 hover:shadow-[0_0_22px_rgba(0,240,255,0.28)]'
        : 'border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10 hover:border-white/30';

  return (
    <button
      ref={btnRef}
      type="button"
      disabled={disabled}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`group relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg px-5 py-2.5 text-sm tracking-wide transition-all duration-200 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 disabled:cursor-not-allowed disabled:opacity-50 ${styles} ${className}`}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
}
