import { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE_DATA } from '../../data/profile';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import type { SectionId } from '../../types/portfolio';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isScrolled = useScrollPosition(24);
  const reducedMotion = useReducedMotion();

  const handleLinkClick = (id: SectionId) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <motion.header
      initial={reducedMotion ? false : { y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        isScrolled || mobileOpen
          ? 'border-b border-cyan-400/20 bg-[#050816]/85 shadow-[0_8px_32px_rgba(0,0,0,0.5)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="group flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/50 bg-cyan-400/10 text-cyan-300 shadow-[0_0_16px_rgba(0,240,255,0.22)] transition-all duration-200 group-hover:scale-105 group-hover:border-cyan-300 group-hover:shadow-[0_0_24px_rgba(0,240,255,0.45)]">
            <span className="font-display text-sm font-bold">K</span>
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-wider text-white sm:text-base">
              {PROFILE_DATA.appName}
            </span>
            <span className="font-mono-code text-[10px] tracking-widest text-cyan-300/80">
              DEVELOPER UNIVERSE
            </span>
          </div>
        </a>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`group font-mono-code relative rounded-lg px-2.5 py-1.5 text-xs tracking-wider uppercase transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isActive
                    ? 'text-cyan-200'
                    : 'text-slate-300 hover:bg-white/[0.04] hover:text-cyan-200'
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId={reducedMotion ? undefined : 'active-nav-pill'}
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-lg border border-cyan-400/40 bg-cyan-400/15 shadow-[0_0_16px_rgba(0,240,255,0.2)]"
                  />
                ) : null}

                <span className="mr-1 text-[10px] text-purple-400">{item.code}</span>
                <span>{item.label}</span>

                {/* Animated hover/active underline */}
                <span
                  aria-hidden="true"
                  className={`absolute right-2 bottom-0.5 left-2 h-[1.5px] rounded-full bg-gradient-to-r from-cyan-400 to-purple-400 transition-transform duration-200 ${
                    isActive
                      ? 'scale-x-100 opacity-100'
                      : 'origin-left scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-75'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-cyan-400/35 bg-cyan-400/10 text-cyan-200 transition hover:bg-cyan-400/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen ? (
        <div className="border-t border-cyan-400/20 bg-[#050816]/95 px-4 py-4 backdrop-blur-xl lg:hidden">
          <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`font-mono-code flex items-center gap-2 rounded-lg border px-3 py-2.5 text-xs uppercase transition ${
                    isActive
                      ? 'border-cyan-400/60 bg-cyan-400/15 text-cyan-200 shadow-[0_0_12px_rgba(0,240,255,0.16)]'
                      : 'border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400/30'
                  }`}
                >
                  <span className="text-[10px] text-purple-400">{item.code}</span>
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>
        </div>
      ) : null}
    </motion.header>
  );
}
