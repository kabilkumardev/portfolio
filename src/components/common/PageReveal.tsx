import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function PageReveal() {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.95 }}
      animate={{ scaleX: 1, opacity: 0 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: 'left center' }}
      className="pointer-events-none fixed top-0 right-0 left-0 z-[70] h-[2px] bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 shadow-[0_0_16px_rgba(0,240,255,0.9)]"
    />
  );
}
