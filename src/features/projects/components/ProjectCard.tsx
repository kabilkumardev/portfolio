import { motion } from 'framer-motion';
import { CheckCircle2, Layers } from 'lucide-react';
import { HudCard } from '../../../components/ui/HudCard';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import type { ProjectItem } from '../../../types/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="h-full"
    >
      <HudCard
        accent={project.accent}
        className="group flex h-full flex-col justify-between p-6"
      >
        <div>
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="font-mono-code text-[11px] tracking-widest text-cyan-300 uppercase">
              {project.code}
            </span>
            <Layers className="h-4 w-4 text-purple-300 transition-transform duration-300 group-hover:scale-110" />
          </div>

          <ProjectVisual variant={project.visualVariant} />

          <h3 className="font-display mt-5 text-lg font-bold tracking-wide text-white sm:text-xl">
            {project.title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.description}</p>

          <div className="mt-4">
            <div className="font-mono-code mb-2 text-[10px] tracking-widest text-purple-300 uppercase">
              KEY FEATURES
            </div>
            <ul className="space-y-1.5 text-xs leading-relaxed text-slate-200 sm:text-sm">
              {project.keyFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-300" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 border-t border-white/10 pt-4">
          <div className="font-mono-code mb-2 text-[10px] tracking-widest text-slate-400 uppercase">
            TECH STACK
          </div>
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="font-mono-code rounded-md border border-cyan-400/20 bg-cyan-400/10 px-2.5 py-1 text-[11px] text-cyan-100 transition group-hover:border-cyan-400/40"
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
