import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ExperienceCard } from './components/ExperienceCard';
import { EXPERIENCE_DATA } from './data/experienceData';

export function Experience() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 60%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="relative z-10 scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          code="03 // EXPERIENCE_TIMELINE"
          title="EXPERIENCE"
          subtitle="Chronological mission log across full-stack and frontend engineering roles."
          accent="purple"
        />

        <div ref={timelineRef} className="relative">
          {/* Base timeline track */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[7px] w-px bg-white/10 sm:left-[15px]"
          />

          {/* Scroll-driven glowing timeline progress beam */}
          <motion.div
            aria-hidden="true"
            style={
              reducedMotion
                ? undefined
                : { scaleY: smoothProgress, transformOrigin: 'top center' }
            }
            className="absolute top-3 bottom-3 left-[7px] w-[2px] -translate-x-[0.5px] rounded-full bg-gradient-to-b from-cyan-400 via-purple-400 to-blue-400 shadow-[0_0_14px_rgba(0,240,255,0.65)] sm:left-[15px]"
          />

          <div className="space-y-8">
            {EXPERIENCE_DATA.map((item, idx) => (
              <ExperienceCard key={item.id} item={item} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
