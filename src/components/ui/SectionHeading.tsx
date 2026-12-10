import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  code: string;
  title: string;
  subtitle?: string;
  accent?: 'cyan' | 'purple' | 'magenta';
  rightSlot?: ReactNode;
}

const ACCENT_MAP = {
  cyan: 'text-cyan-300 border-cyan-400/40 bg-cyan-400/10',
  purple: 'text-purple-300 border-purple-400/40 bg-purple-400/10',
  magenta: 'text-pink-300 border-pink-400/40 bg-pink-400/10',
};

export function SectionHeading({
  code,
  title,
  subtitle,
  accent = 'cyan',
  rightSlot,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
    >
      <div>
        <div className="mb-3 inline-flex items-center gap-2">
          <span
            className={`font-mono-code rounded border px-2.5 py-1 text-xs font-semibold tracking-widest uppercase ${ACCENT_MAP[accent]}`}
          >
            {code}
          </span>
          <span className="h-px w-10 bg-gradient-to-r from-cyan-400/60 to-transparent" />
        </div>
        <h2 className="font-display text-2xl font-bold tracking-wide text-white sm:text-3xl lg:text-4xl">
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">{subtitle}</p>
        ) : null}
      </div>
      {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
    </motion.div>
  );
}
