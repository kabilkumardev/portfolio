import { motion } from 'framer-motion';
import { Building2, Calendar, GraduationCap } from 'lucide-react';
import { HudCard } from '../../components/ui/HudCard';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { EDUCATION_DATA } from './data/educationData';

export function Education() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="education" className="relative z-10 scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          code="07 // EDUCATION_NODE"
          title="EDUCATION"
          subtitle="Undergraduate engineering foundation."
          accent="purple"
        />

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
        >
          <HudCard accent="purple" className="p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="flex items-start gap-4 sm:gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-purple-400/45 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 text-purple-200 shadow-[0_0_24px_rgba(168,85,247,0.22)]">
                  <GraduationCap className="h-7 w-7 text-cyan-300" />
                </div>

                <div>
                  <div className="font-mono-code mb-1.5 text-xs tracking-widest text-cyan-300 uppercase">
                    {EDUCATION_DATA.code}
                  </div>
                  <h3 className="font-display text-xl font-bold tracking-wide text-white sm:text-2xl">
                    {EDUCATION_DATA.degree}
                  </h3>
                  <p className="mt-1 text-base font-medium text-purple-200">
                    {EDUCATION_DATA.specialization}
                  </p>
                  <p className="mt-2 flex items-center gap-2 text-sm text-slate-300">
                    <Building2 className="h-4 w-4 text-cyan-300" />
                    <span>{EDUCATION_DATA.institution}</span>
                  </p>
                </div>
              </div>

              <div className="font-mono-code inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-cyan-400/35 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-200 md:self-center">
                <Calendar className="h-4 w-4 text-purple-300" />
                <span>{EDUCATION_DATA.duration}</span>
              </div>
            </div>
          </HudCard>
        </motion.div>
      </div>
    </section>
  );
}
