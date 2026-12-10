import { motion } from 'framer-motion';
import { Bot, Code2, Palette, Server, Wrench } from 'lucide-react';
import { HudCard } from '../../../components/ui/HudCard';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import type { SkillCategory } from '../../../types/portfolio';

interface SkillCategoryCardProps {
  category: SkillCategory;
  index: number;
}

const CATEGORY_ICONS = {
  frontend: Code2,
  backend: Server,
  'ui-styling': Palette,
  'ai-assisted': Bot,
  'testing-tools': Wrench,
};

const TAG_GLOW = {
  cyan: 'border-cyan-400/25 bg-cyan-400/10 text-cyan-100 hover:border-cyan-300/60 hover:bg-cyan-400/20',
  purple:
    'border-purple-400/25 bg-purple-400/10 text-purple-100 hover:border-purple-300/60 hover:bg-purple-400/20',
  magenta:
    'border-pink-400/25 bg-pink-400/10 text-pink-100 hover:border-pink-300/60 hover:bg-pink-400/20',
  blue: 'border-blue-400/25 bg-blue-400/10 text-blue-100 hover:border-blue-300/60 hover:bg-blue-400/20',
};

const ICON_BOX = {
  cyan: 'border-cyan-400/40 bg-cyan-400/15 text-cyan-300',
  purple: 'border-purple-400/40 bg-purple-400/15 text-purple-300',
  magenta: 'border-pink-400/40 bg-pink-400/15 text-pink-300',
  blue: 'border-blue-400/40 bg-blue-400/15 text-blue-300',
};

export function SkillCategoryCard({ category, index }: SkillCategoryCardProps) {
  const reducedMotion = useReducedMotion();
  const Icon = CATEGORY_ICONS[category.id];

  return (
    <motion.div
      layout={!reducedMotion}
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="h-full"
    >
      <HudCard
        accent={category.accent}
        className="flex h-full flex-col justify-between p-6"
      >
        <div>
          <div className="mb-4 flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-lg border ${ICON_BOX[category.accent]}`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <div className="font-mono-code text-[10px] tracking-widest text-slate-400 uppercase">
                  {category.code}
                </div>
                <h3 className="font-display text-base font-bold tracking-wide text-white sm:text-lg">
                  {category.title}
                </h3>
              </div>
            </div>
            <span className="font-mono-code rounded border border-white/15 bg-white/5 px-2 py-0.5 text-[11px] text-slate-300">
              {category.skills.length}
            </span>
          </div>

          <p className="mb-4 text-xs leading-relaxed text-slate-300 sm:text-sm">
            {category.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {category.skills.map((skill) => (
            <span
              key={skill}
              className={`font-mono-code rounded-lg border px-3 py-1.5 text-xs transition-all duration-200 ${TAG_GLOW[category.accent]}`}
            >
              {skill}
            </span>
          ))}
        </div>
      </HudCard>
    </motion.div>
  );
}
