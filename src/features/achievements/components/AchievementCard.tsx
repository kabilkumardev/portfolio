import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Activity, Gauge, Plug, Users, Zap } from 'lucide-react';
import { HudCard } from '../../../components/ui/HudCard';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import type { AchievementItem } from '../../../types/portfolio';

interface AchievementCardProps {
  item: AchievementItem;
  index: number;
}

const ICONS = {
  activity: Activity,
  zap: Zap,
  gauge: Gauge,
  plug: Plug,
  users: Users,
};

const METRIC_COLOR = {
  cyan: 'from-cyan-300 to-sky-400',
  purple: 'from-purple-300 to-fuchsia-400',
  blue: 'from-blue-300 to-cyan-400',
  magenta: 'from-pink-300 to-purple-400',
};

const METRIC_GLOW = {
  cyan: 'drop-shadow-[0_0_16px_rgba(0,240,255,0.35)]',
  purple: 'drop-shadow-[0_0_16px_rgba(168,85,247,0.35)]',
  blue: 'drop-shadow-[0_0_16px_rgba(59,130,246,0.35)]',
  magenta: 'drop-shadow-[0_0_16px_rgba(244,63,142,0.35)]',
};

const ICON_STYLE = {
  cyan: 'border-cyan-400/40 bg-cyan-400/15 text-cyan-300',
  purple: 'border-purple-400/40 bg-purple-400/15 text-purple-300',
  blue: 'border-blue-400/40 bg-blue-400/15 text-blue-300',
  magenta: 'border-pink-400/40 bg-pink-400/15 text-pink-300',
};

export function AchievementCard({ item, index }: AchievementCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const hasAnimatedRef = useRef(false);
  const isInView = useInView(cardRef, { once: true, amount: 0.35 });
  const reducedMotion = useReducedMotion();
  const [count, setCount] = useState<number>(0);

  useEffect(() => {
    if (
      !isInView ||
      hasAnimatedRef.current ||
      item.numericTarget === undefined ||
      reducedMotion
    ) {
      return;
    }

    hasAnimatedRef.current = true;
    const target = item.numericTarget;
    const duration = 900;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [isInView, item.numericTarget, reducedMotion]);

  const Icon = ICONS[item.icon];
  const displayedValue =
    item.numericTarget !== undefined
      ? `${reducedMotion ? item.numericTarget : count}${item.suffix ?? ''}`
      : item.metric;

  return (
    <motion.article
      ref={cardRef}
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className={index === 4 ? 'md:col-span-2 lg:col-span-1' : undefined}
    >
      <HudCard
        accent={item.accent}
        className="group flex h-full flex-col justify-between p-6"
      >
        <div>
          <div className="mb-4 flex items-center justify-between gap-3">
            <span className="font-mono-code text-[11px] tracking-widest text-slate-400 uppercase">
              {item.code}
            </span>
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-transform duration-200 group-hover:scale-105 ${ICON_STYLE[item.accent]}`}
            >
              <Icon className="h-4.5 w-4.5" />
            </div>
          </div>

          <div
            className={`font-display bg-gradient-to-r bg-clip-text text-3xl font-extrabold tracking-wide text-transparent sm:text-4xl ${METRIC_COLOR[item.accent]} ${METRIC_GLOW[item.accent]}`}
          >
            {displayedValue}
          </div>

          <h3 className="mt-3 text-base font-bold text-white sm:text-lg">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>
        </div>
      </HudCard>
    </motion.article>
  );
}
