import { ArrowUp, Cpu, Mail } from 'lucide-react';
import { PROFILE_DATA } from '../../data/profile';
import type { SectionId } from '../../types/portfolio';
import { LinkedInIcon } from '../ui/LinkedInIcon';

interface FooterProps {
  onNavigate: (id: SectionId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-cyan-400/20 bg-[#03050c]/95 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Cpu className="h-4 w-4 text-cyan-300" />
              <span className="font-display text-sm font-bold tracking-wider text-white">
                {PROFILE_DATA.appName}
              </span>
              <span className="font-mono-code text-xs text-cyan-300">
                // {PROFILE_DATA.role}
              </span>
            </div>
            <p className="font-mono-code mt-2 text-xs text-slate-300">
              {PROFILE_DATA.headlineStack.join(' | ')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE_DATA.email}`}
              aria-label={`Send email to ${PROFILE_DATA.email}`}
              className="font-mono-code inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/25 bg-cyan-400/10 px-3 py-2 text-xs text-cyan-200 transition hover:border-cyan-300 hover:bg-cyan-400/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>{PROFILE_DATA.email}</span>
            </a>

            <a
              href={PROFILE_DATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Kabil Kumar M LinkedIn profile"
              className="font-mono-code inline-flex items-center gap-1.5 rounded-lg border border-purple-400/30 bg-purple-500/10 px-3 py-2 text-xs text-purple-200 transition hover:border-purple-300 hover:bg-purple-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>

            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="Back to top of portfolio"
              className="font-mono-code inline-flex cursor-pointer items-center gap-2 rounded-lg border border-cyan-400/35 bg-white/5 px-3.5 py-2 text-xs text-slate-100 transition hover:border-cyan-300 hover:bg-cyan-400/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <ArrowUp className="h-3.5 w-3.5 text-cyan-300" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-white/10 pt-5 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {PROFILE_DATA.name}. All rights reserved.
          </p>
          <p className="font-mono-code text-[11px] text-slate-400">
            {PROFILE_DATA.location} &middot; {PROFILE_DATA.appName}
          </p>
        </div>
      </div>
    </footer>
  );
}
