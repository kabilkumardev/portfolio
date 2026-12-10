import { useEffect, useRef } from 'react';
import { useIsMobile } from '../../hooks/useIsMobile';
import { usePointerFine } from '../../hooks/usePointerFine';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function CursorSpotlight() {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile(768);
  const isPointerFine = usePointerFine();

  const enabled = !reducedMotion && !isMobile && isPointerFine;

  useEffect(() => {
    const el = glowRef.current;
    if (!el || !enabled) return;

    let rafId = 0;
    let clientX = window.innerWidth / 2;
    let clientY = window.innerHeight / 3;

    const updateGlow = () => {
      el.style.background = `radial-gradient(520px circle at ${clientX}px ${clientY}px, rgba(0, 240, 255, 0.08), rgba(168, 85, 247, 0.045) 42%, transparent 72%)`;
      rafId = 0;
    };

    const handlePointerMove = (event: PointerEvent) => {
      clientX = event.clientX;
      clientY = event.clientY;
      el.style.opacity = '1';
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateGlow);
      }
    };

    const handlePointerLeave = () => {
      el.style.opacity = '0';
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] opacity-0 transition-opacity duration-300"
    />
  );
}
