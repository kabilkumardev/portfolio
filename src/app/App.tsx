import { useCallback } from 'react';
import { motion } from 'framer-motion';
import { CursorSpotlight } from '../components/common/CursorSpotlight';
import { CyberBackground } from '../components/common/CyberBackground';
import { PageReveal } from '../components/common/PageReveal';
import { Footer } from '../components/layout/Footer';
import { Navbar } from '../components/layout/Navbar';
import { About } from '../features/about/About';
import { Achievements } from '../features/achievements/Achievements';
import { Contact } from '../features/contact/Contact';
import { Education } from '../features/education/Education';
import { Experience } from '../features/experience/Experience';
import { Hero } from '../features/hero/Hero';
import { Projects } from '../features/projects/Projects';
import { Skills } from '../features/skills/Skills';
import { useActiveSection } from '../hooks/useActiveSection';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { SectionId } from '../types/portfolio';

export function App() {
  const activeSection = useActiveSection();
  const reducedMotion = useReducedMotion();

  const handleNavigate = useCallback(
    (id: SectionId) => {
      const target = document.getElementById(id);
      if (!target) return;
      target.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    },
    [reducedMotion]
  );

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="relative min-h-screen bg-[#03050c] text-slate-100"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-cyan-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
      >
        Skip to main content
      </a>

      <PageReveal />
      <CyberBackground />
      <CursorSpotlight />
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main id="main-content" className="relative z-10">
        <Hero onNavigate={handleNavigate} />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <Education />
        <Contact />
      </main>

      <Footer onNavigate={handleNavigate} />
    </motion.div>
  );
}

export default App;
