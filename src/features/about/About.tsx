import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Blocks,
  Bot,
  Code2,
  Gauge,
  Globe,
  MapPin,
  Server,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { HudCard } from '../../components/ui/HudCard';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { PROFILE_DATA } from '../../data/profile';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { ProfileStat } from '../../types/portfolio';
import './About.css';

const AREA_ICONS: Record<string, typeof Code2> = {
  frontend: Code2,
  backend: Server,
  'rest-api': Globe,
  'reusable-architecture': Blocks,
  performance: Gauge,
  'ai-assisted': Bot,
};

function AnimatedStatCard({ stat, index }: { stat: ProfileStat; index: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const reducedMotion = useReducedMotion();
  const [count, setCount] = useState<number>(0);

  useEffect(() => {
    if (!isInView || stat.numericTarget === undefined || reducedMotion) return;

    const target = stat.numericTarget;
    const duration = 700;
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
  }, [isInView, reducedMotion, stat.numericTarget]);

  const displayedCount = reducedMotion && stat.numericTarget !== undefined ? stat.numericTarget : count;

  const accentColors = [
    'text-cyan-300 border-cyan-400/30',
    'text-purple-300 border-purple-400/30',
    'text-blue-300 border-blue-400/30',
    'text-pink-300 border-pink-400/30',
  ];

  return (
    <motion.div
      ref={ref}
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      className={`rounded-xl border bg-[#060b1c]/90 p-4 ${accentColors[index % accentColors.length]}`}
    >
      <div className="font-mono-code text-[11px] tracking-wider text-slate-400 uppercase">
        {stat.label}
      </div>
      <div className="font-display mt-1 text-2xl font-bold text-white sm:text-3xl">
        {stat.numericTarget !== undefined ? (
          <>
            <span>{displayedCount}</span>
            <span className="text-base font-semibold text-cyan-300">{stat.suffix}</span>
          </>
        ) : (
          stat.value
        )}
      </div>
      <p className="mt-1 text-xs text-slate-300">{stat.detail}</p>
    </motion.div>
  );
}

export function About() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="about" className="relative z-10 scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          code="02 // IDENTITY_PROFILE"
          title={PROFILE_DATA.aboutHeading}
          subtitle={PROFILE_DATA.aboutSubtitle}
          accent="cyan"
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Modern Developer Profile Card with Animated Statistics */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <HudCard accent="purple" className="about-card-glow h-full p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/45 bg-gradient-to-br from-cyan-500/20 to-purple-500/25 text-cyan-200 shadow-[0_0_20px_rgba(0,240,255,0.2)]">
                    <UserCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold tracking-wide text-white">
                      {PROFILE_DATA.appName}
                    </h3>
                    <p className="text-sm text-cyan-300">{PROFILE_DATA.role}</p>
                  </div>
                </div>
                <span className="font-mono-code inline-flex items-center gap-1 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-2.5 py-1 text-[10px] text-cyan-200">
                  <ShieldCheck className="h-3 w-3" />
                  VERIFIED
                </span>
              </div>

              <div className="mt-5 space-y-2 text-sm text-slate-300">
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-xs text-slate-400">LOCATION</span>
                  <span className="inline-flex items-center gap-1.5 text-white">
                    <MapPin className="h-3.5 w-3.5 text-pink-400" />
                    {PROFILE_DATA.location}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-xs text-slate-400">EXPERIENCE</span>
                  <span className="font-medium text-cyan-200">{PROFILE_DATA.experienceYears}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-xs text-slate-400">AI WORKFLOW</span>
                  <span className="font-medium text-purple-200">Cursor &amp; Claude</span>
                </div>
              </div>

              {/* Animated Stats Grid */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                {PROFILE_DATA.profileStats.map((stat, idx) => (
                  <AnimatedStatCard key={stat.id} stat={stat} index={idx} />
                ))}
              </div>
            </HudCard>
          </motion.div>

          {/* Professional Summary & 6 Highlight Areas */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.05 }}
            >
              <HudCard accent="cyan" className="p-6 sm:p-7">
                <div className="font-mono-code mb-3 text-xs tracking-widest text-cyan-300 uppercase">
                  PROFESSIONAL_SUMMARY.LOG
                </div>
                <p className="text-base leading-relaxed text-slate-200 sm:text-[17px]">
                  {PROFILE_DATA.summary}
                </p>
              </HudCard>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2">
              {PROFILE_DATA.highlightAreas.map((area, idx) => {
                const Icon = AREA_ICONS[area.id] ?? Code2;
                return (
                  <motion.div
                    key={area.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                  >
                    <HudCard
                      accent={idx % 2 === 0 ? 'cyan' : 'purple'}
                      className="h-full p-5"
                    >
                      <div className="mb-2.5 flex items-center justify-between">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/35 bg-cyan-400/10 text-cyan-300">
                          <Icon className="h-4.5 w-4.5" />
                        </div>
                        <span className="font-mono-code text-[10px] tracking-widest text-slate-400">
                          {area.code}
                        </span>
                      </div>
                      <h3 className="text-base font-semibold text-white">{area.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                        {area.description}
                      </p>
                    </HudCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
