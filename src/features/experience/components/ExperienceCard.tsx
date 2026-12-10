import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, Calendar, ChevronRight } from 'lucide-react';
import { HudCard } from '../../../components/ui/HudCard';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import type { ExperienceItem } from '../../../types/portfolio';

interface ExperienceCardProps {
  item: ExperienceItem;
  index: number;
}

const NODE_DOT_COLORS = {
  cyan: 'border-cyan-300 bg-cyan-400 shadow-[0_0_18px_rgba(0,240,255,0.9)]',
  purple: 'border-purple-300 bg-purple-400 shadow-[0_0_18px_rgba(168,85,247,0.9)]',
  blue: 'border-blue-300 bg-blue-400 shadow-[0_0_18px_rgba(59,130,246,0.9)]',
};

const PULSE_RING_COLORS = {
  cyan: 'bg-cyan-400/50',
  purple: 'bg-purple-400/50',
  blue: 'bg-blue-400/50',
};

const BADGE_COLORS = {
  cyan: 'border-cyan-400/35 bg-cyan-400/10 text-cyan-200',
  purple: 'border-purple-400/35 bg-purple-400/10 text-purple-200',
  blue: 'border-blue-400/35 bg-blue-400/10 text-blue-200',
};

export function ExperienceCard({ item, index }: ExperienceCardProps) {
  const reducedMotion = useReducedMotion();
  const nodeRef = useRef<HTMLElement | null>(null);
  const isNodeActive = useInView(nodeRef, { amount: 0.3 });

  return (
    <motion.article
      ref={nodeRef}
      initial={reducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="relative pl-8 sm:pl-12"
    >
      {/* Timeline Node Marker with active glow & pulse */}
      <span
        aria-hidden="true"
        className={`absolute top-7 left-0 flex h-4 w-4 items-center justify-center rounded-full border-2 transition-all duration-300 sm:left-2 ${
          isNodeActive ? `${NODE_DOT_COLORS[item.accent]} scale-110` : 'border-slate-500 bg-slate-800'
        }`}
      >
        {isNodeActive && !reducedMotion ? (
          <span
            className={`absolute inline-flex h-7 w-7 animate-ping rounded-full opacity-55 ${PULSE_RING_COLORS[item.accent]}`}
          />
        ) : null}
      </span>

      <HudCard accent={item.accent} className="p-6 sm:p-7">
        <div className="flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="font-mono-code mb-1.5 text-[11px] tracking-widest text-cyan-300/90 uppercase">
              {item.missionCode}
            </div>
            <h3 className="font-display text-lg font-bold tracking-wide text-white sm:text-xl">
              {item.company}
            </h3>
            <div className="mt-1 flex items-center gap-2 text-sm font-medium text-purple-200">
              <Briefcase className="h-4 w-4 text-cyan-300" />
              <span>{item.role}</span>
            </div>
          </div>

          <div
            className={`font-mono-code inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border px-3 py-1 text-xs ${BADGE_COLORS[item.accent]}`}
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>{item.period}</span>
          </div>
        </div>

        <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300">
          {item.responsibilities.map((point) => (
            <li key={point} className="flex items-start gap-2.5">
              <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-cyan-300" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 border-t border-white/10 pt-4">
          <div className="font-mono-code mb-2 text-[10px] tracking-widest text-slate-400 uppercase">
            TECHNOLOGIES DEPLOYED
          </div>
          <div className="flex flex-wrap gap-2">
            {item.technologies.map((tech) => (
              <span
                key={tech}
                className="font-mono-code rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-slate-200 transition hover:border-cyan-400/45 hover:text-cyan-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </HudCard>
    </motion.article>
  );
}
