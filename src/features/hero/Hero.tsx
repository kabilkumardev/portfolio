import { motion, useMotionValue, useSpring } from 'framer-motion';
import {
  AlertCircle,
  Braces,
  ChevronDown,
  Code2,
  Cpu,
  Database,
  Download,
  FileCode2,
  FolderGit2,
  GitBranch,
  Layers,
  MapPin,
  Rocket,
  Server,
  Sparkles,
  X,
} from 'lucide-react';
import { HudCard } from '../../components/ui/HudCard';
import { NeonButton } from '../../components/ui/NeonButton';
import { PROFILE_DATA } from '../../data/profile';
import { useIsMobile } from '../../hooks/useIsMobile';
import { usePointerFine } from '../../hooks/usePointerFine';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useResumeDownload } from '../../hooks/useResumeDownload';
import type { SectionId } from '../../types/portfolio';
import './Hero.css';

interface HeroProps {
  onNavigate: (id: SectionId) => void;
}

const FLOATING_TECH_NODES = [
  {
    label: 'React.js',
    Icon: Code2,
    pos: 'top-4 left-2 sm:top-6 sm:left-4',
    color: 'text-cyan-300 border-cyan-400/40',
  },
  {
    label: 'TypeScript',
    Icon: FileCode2,
    pos: 'top-6 right-2 sm:top-8 sm:right-4',
    color: 'text-blue-300 border-blue-400/40',
  },
  {
    label: 'Python',
    Icon: Braces,
    pos: 'bottom-20 left-0 sm:bottom-24 sm:left-2',
    color: 'text-purple-300 border-purple-400/40',
  },
  {
    label: 'FastAPI',
    Icon: Server,
    pos: 'bottom-16 right-0 sm:bottom-20 sm:right-2',
    color: 'text-pink-300 border-pink-400/40',
  },
  {
    label: 'Go',
    Icon: Cpu,
    pos: 'bottom-2 left-1/2 -translate-x-1/2',
    color: 'text-cyan-200 border-cyan-300/40',
  },
];

export function Hero({ onNavigate }: HeroProps) {
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile(768);
  const isPointerFine = usePointerFine();
  const parallaxEnabled = !reducedMotion && !isMobile && isPointerFine;

  const {
    isChecking: isCheckingResume,
    notice: resumeNotice,
    triggerDownload: handleDownloadResume,
    dismissNotice,
  } = useResumeDownload();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const visualX = useSpring(rawX, { stiffness: 120, damping: 20 });
  const visualY = useSpring(rawY, { stiffness: 120, damping: 20 });

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!parallaxEnabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(nx * 18);
    rawY.set(ny * 14);
  };

  const handleHeroPointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section
      id="home"
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28"
    >
      {/* Moving futuristic floor grid (desktop) */}
      {!isMobile ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-64 overflow-hidden opacity-45"
          style={{
            maskImage: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)',
            WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)',
          }}
        >
          <div className="hero-moving-grid h-full w-full" />
        </div>
      ) : null}

      {/* Slowly moving ambient background light sources */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-20 -left-24 h-72 w-72 rounded-full bg-cyan-500/16 blur-3xl sm:h-96 sm:w-96 ${
          !reducedMotion && !isMobile ? 'hero-light-sweep' : ''
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute right-0 bottom-10 h-72 w-72 rounded-full bg-purple-600/16 blur-3xl sm:h-96 sm:w-96 ${
          !reducedMotion && !isMobile ? 'hero-light-sweep' : ''
        }`}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left column: Hero Identity & Staggered Entrance */}
        <div className="lg:col-span-7">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3.5 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2.5 w-2.5">
              {!reducedMotion ? (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              ) : null}
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-300" />
            </span>
            <span className="font-mono-code text-[11px] font-medium tracking-wider text-cyan-200 sm:text-xs">
              {PROFILE_DATA.availabilityLabel}
            </span>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="mb-2 flex items-center gap-2 text-xs tracking-widest text-purple-300 uppercase"
          >
            <Code2 className="h-3.5 w-3.5 text-cyan-300" />
            <span className="font-mono-code">BOOT_SEQUENCE // DEVELOPER UNIVERSE</span>
          </motion.div>

          {/* Animated Name Reveal */}
          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 20, letterSpacing: '0.18em' }}
            animate={{ opacity: 1, y: 0, letterSpacing: '0.06em' }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display neon-text-glow text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl"
          >
            <span className="bg-gradient-to-r from-cyan-300 via-sky-100 to-purple-400 bg-clip-text text-transparent">
              {PROFILE_DATA.appName}
            </span>
          </motion.h1>

          {/* Animated Gradient Role */}
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-3 text-xl font-bold sm:text-2xl"
          >
            <span className="animated-gradient-text">{PROFILE_DATA.role}</span>
          </motion.p>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="font-mono-code mt-3 inline-block rounded-lg border border-purple-400/30 bg-purple-500/10 px-3.5 py-1.5 text-xs tracking-wide text-purple-200 shadow-[0_0_20px_rgba(168,85,247,0.12)] sm:text-sm"
          >
            {PROFILE_DATA.headlineStack.join(' | ')}
          </motion.p>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            &ldquo;{PROFILE_DATA.tagline}&rdquo;
          </motion.p>

          {/* Professional info strip */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.34 }}
            className="mt-6 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3"
          >
            <div className="cyber-glass rounded-lg px-3.5 py-2.5 transition hover:border-cyan-400/45">
              <div className="font-mono-code text-[10px] tracking-widest text-cyan-300 uppercase">
                Experience
              </div>
              <div className="mt-0.5 text-sm font-semibold text-white">
                {PROFILE_DATA.experienceYears}
              </div>
            </div>
            <div className="cyber-glass rounded-lg px-3.5 py-2.5 transition hover:border-purple-400/45">
              <div className="font-mono-code text-[10px] tracking-widest text-purple-300 uppercase">
                Location
              </div>
              <div className="mt-0.5 flex items-center gap-1.5 text-sm font-semibold text-white">
                <MapPin className="h-3.5 w-3.5 text-pink-400" />
                <span>{PROFILE_DATA.location}</span>
              </div>
            </div>
            <div className="cyber-glass rounded-lg px-3.5 py-2.5 transition hover:border-blue-400/45">
              <div className="font-mono-code text-[10px] tracking-widest text-blue-300 uppercase">
                Role
              </div>
              <div className="mt-0.5 text-sm font-semibold text-white">
                {PROFILE_DATA.role}
              </div>
            </div>
          </motion.div>

          {/* Primary CTA Buttons */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <NeonButton
              variant="primary"
              onClick={() => onNavigate('projects')}
              className="w-full sm:w-auto"
            >
              <Rocket className="h-4 w-4" />
              <span>Explore My Work</span>
            </NeonButton>

            <NeonButton
              variant="secondary"
              onClick={handleDownloadResume}
              disabled={isCheckingResume}
              className="w-full sm:w-auto"
            >
              <Download className="h-4 w-4" />
              <span>{isCheckingResume ? 'Checking PDF...' : 'Download Resume'}</span>
            </NeonButton>
          </motion.div>

          {resumeNotice ? (
            <div
              role="status"
              className="mt-4 flex max-w-xl items-start justify-between gap-3 rounded-lg border border-pink-400/40 bg-pink-500/10 px-4 py-3 text-xs text-pink-100 backdrop-blur-md"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-pink-300" />
                <div>
                  <p className="font-semibold text-pink-200">Resume Placeholder Active</p>
                  <p className="mt-0.5 leading-relaxed text-pink-100/90">{resumeNotice}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={dismissNotice}
                aria-label="Dismiss resume notice"
                className="cursor-pointer rounded p-1 text-pink-200 hover:bg-pink-400/20"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : null}
        </div>

        {/* Right column: Layered Parallax Software Architecture Visual + Profile HUD */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.14 }}
          style={parallaxEnabled ? { x: visualX, y: visualY } : undefined}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto flex max-w-md flex-col items-center">
            {/* Layered Floating Abstract Code Panel (Desktop) */}
            {!isMobile ? (
              <motion.div
                aria-hidden="true"
                animate={reducedMotion ? undefined : { y: [0, -7, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                className="cyber-glass pointer-events-none absolute -top-5 -left-4 z-0 hidden rounded-lg border border-cyan-400/25 px-3 py-2 text-[10px] shadow-lg sm:block"
              >
                <div className="font-mono-code flex items-center gap-1.5 text-cyan-300">
                  <GitBranch className="h-3 w-3" />
                  <span>architecture.ts</span>
                </div>
                <div className="font-mono-code mt-1 space-y-0.5 text-slate-400">
                  <div>
                    <span className="text-purple-300">export</span> stack = [&apos;React&apos;,
                    &apos;FastAPI&apos;, &apos;Go&apos;];
                  </div>
                </div>
              </motion.div>
            ) : null}

            {/* Neon Orbital Core Visual */}
            <div className="relative flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80">
              {/* Outer glowing ring */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 rounded-full border border-cyan-400/35 shadow-[0_0_40px_rgba(0,240,255,0.18)] ${
                  !isMobile ? 'hero-ring-spin' : ''
                }`}
              >
                <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_12px_#00f0ff]" />
              </div>

              {/* Inner dashed ring */}
              <div
                aria-hidden="true"
                className={`absolute inset-6 rounded-full border border-dashed border-purple-400/45 ${
                  !isMobile ? 'hero-ring-spin-reverse' : ''
                }`}
              >
                <span className="absolute right-1.5 bottom-3 h-2.5 w-2.5 rounded-full bg-pink-400 shadow-[0_0_12px_#ec4899]" />
              </div>

              {/* Inner geometric frame */}
              <div
                aria-hidden="true"
                className="absolute inset-12 rotate-45 rounded-2xl border border-blue-400/20"
              />

              {/* Center Hologram Core */}
              <div className="cyber-glass relative z-10 flex h-36 w-36 flex-col items-center justify-center rounded-full border border-cyan-300/45 p-4 text-center shadow-[0_0_55px_rgba(168,85,247,0.24)] sm:h-44 sm:w-44">
                <Sparkles className="mb-1.5 h-6 w-6 text-cyan-300" />
                <span className="font-display text-sm font-bold tracking-wider text-white sm:text-base">
                  KABIL.EXE
                </span>
                <span className="font-mono-code mt-1 text-[10px] tracking-widest text-purple-300">
                  SYS // ONLINE
                </span>
                <div className="mt-2 flex items-center gap-1.5 text-[10px] text-slate-300">
                  <Layers className="h-3 w-3 text-cyan-300" />
                  <span>Full Stack</span>
                </div>
              </div>

              {/* Floating Tech Badges */}
              {FLOATING_TECH_NODES.map(({ label, Icon, pos, color }, idx) => (
                <motion.div
                  key={label}
                  animate={
                    reducedMotion || isMobile
                      ? undefined
                      : { y: [0, idx % 2 === 0 ? -6 : 6, 0] }
                  }
                  transition={{
                    duration: 3.2 + idx * 0.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className={`cyber-glass font-mono-code absolute z-20 flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium shadow-lg transition-transform duration-200 hover:scale-105 ${pos} ${color}`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{label}</span>
                </motion.div>
              ))}
            </div>

            {/* Profile Information HUD Panel */}
            <HudCard accent="purple" className="mt-4 w-full p-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Database className="h-4 w-4 text-cyan-300" />
                  <span className="font-mono-code text-xs font-semibold tracking-wider text-cyan-200">
                    DEVELOPER_PROFILE.HUD
                  </span>
                </div>
                <span className="font-mono-code rounded border border-cyan-400/30 bg-cyan-400/10 px-2 py-0.5 text-[10px] text-cyan-300">
                  ONLINE
                </span>
              </div>

              <div className="mt-3.5 space-y-2.5 text-xs sm:text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-code text-slate-400">ROLE</span>
                  <span className="font-medium text-white">{PROFILE_DATA.role}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-code text-slate-400">EXPERIENCE</span>
                  <span className="font-medium text-cyan-300">{PROFILE_DATA.experienceYears}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-code text-slate-400">LOCATION</span>
                  <span className="font-medium text-white">{PROFILE_DATA.location}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-code text-slate-400">ARCHITECTURE</span>
                  <span className="inline-flex items-center gap-1 font-medium text-purple-200">
                    <FolderGit2 className="h-3.5 w-3.5 text-purple-300" />
                    End-to-End Web Apps
                  </span>
                </div>
              </div>
            </HudCard>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Cue */}
      <button
        type="button"
        onClick={() => onNavigate('about')}
        aria-label="Scroll to About section"
        className="font-mono-code absolute bottom-5 left-1/2 hidden -translate-x-1/2 cursor-pointer flex-col items-center gap-1 text-[11px] tracking-widest text-slate-400 transition hover:text-cyan-300 sm:flex"
      >
        <span>SCROLL TO EXPLORE</span>
        <ChevronDown className="h-4 w-4 animate-bounce text-cyan-300" />
      </button>
    </section>
  );
}
