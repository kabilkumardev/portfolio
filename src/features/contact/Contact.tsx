import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  User,
  X,
} from 'lucide-react';
import { HudCard } from '../../components/ui/HudCard';
import { LinkedInIcon } from '../../components/ui/LinkedInIcon';
import { NeonButton } from '../../components/ui/NeonButton';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useResumeDownload } from '../../hooks/useResumeDownload';
import { ContactForm } from './components/ContactForm';
import { CONTACT_INFO } from './data/contactData';

export function Contact() {
  const reducedMotion = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { isChecking, notice, triggerDownload, dismissNotice } = useResumeDownload();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="contact" className="relative z-10 scroll-mt-20 py-20 pb-24 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          code="08 // CONTACT_CONSOLE"
          title="CONTACT"
          subtitle="Open for technical discussions, full-stack engineering roles, and collaboration."
          accent="cyan"
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Details + Resume Card */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            <HudCard accent="purple" className="p-6 sm:p-7">
              <div className="font-mono-code mb-4 text-xs tracking-widest text-purple-300 uppercase">
                DIRECT_CHANNELS.HUD
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-3.5">
                  <User className="mt-0.5 h-4.5 w-4.5 shrink-0 text-cyan-300" />
                  <div>
                    <div className="font-mono-code text-[10px] tracking-widest text-slate-400 uppercase">
                      Name
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-white">
                      {CONTACT_INFO.name}
                    </div>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-3.5 transition hover:border-cyan-400/35">
                  <div className="flex min-w-0 items-start gap-3">
                    <Mail className="mt-0.5 h-4.5 w-4.5 shrink-0 text-cyan-300" />
                    <div className="min-w-0">
                      <div className="font-mono-code text-[10px] tracking-widest text-slate-400 uppercase">
                        Email
                      </div>
                      <a
                        href={`mailto:${CONTACT_INFO.email}`}
                        className="mt-0.5 block truncate text-sm font-medium text-cyan-200 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                      >
                        {CONTACT_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="font-mono-code inline-flex shrink-0 cursor-pointer items-center gap-1 rounded border border-cyan-400/35 bg-cyan-400/10 px-2.5 py-1 text-[11px] text-cyan-200 transition hover:bg-cyan-400/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-300" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-3.5">
                  <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-pink-400" />
                  <div>
                    <div className="font-mono-code text-[10px] tracking-widest text-slate-400 uppercase">
                      Location
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-white">
                      {CONTACT_INFO.location}
                    </div>
                  </div>
                </div>

                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-lg border border-purple-400/25 bg-purple-500/10 p-3.5 transition hover:border-purple-300/60 hover:bg-purple-500/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <LinkedInIcon className="h-4.5 w-4.5 shrink-0 text-purple-300" />
                    <div className="min-w-0">
                      <div className="font-mono-code text-[10px] tracking-widest text-slate-400 uppercase">
                        LinkedIn Profile
                      </div>
                      <div className="mt-0.5 truncate text-sm font-medium text-purple-200">
                        {CONTACT_INFO.linkedinLabel}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-purple-200" />
                </a>
              </div>

              {/* Resume Download Action */}
              <div className="mt-6 border-t border-white/10 pt-5">
                <div className="font-mono-code mb-2.5 text-[10px] tracking-widest text-slate-400 uppercase">
                  CURRICULUM VITAE
                </div>
                <NeonButton
                  variant="secondary"
                  onClick={triggerDownload}
                  disabled={isChecking}
                  className="w-full"
                >
                  <Download className="h-4 w-4" />
                  <span>{isChecking ? 'Checking Resume PDF...' : 'Download Resume'}</span>
                </NeonButton>

                {notice ? (
                  <div
                    role="status"
                    className="mt-3 flex items-start justify-between gap-2 rounded-lg border border-pink-400/40 bg-pink-500/10 p-3 text-xs text-pink-100"
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-pink-300" />
                      <span>{notice}</span>
                    </div>
                    <button
                      type="button"
                      onClick={dismissNotice}
                      aria-label="Dismiss resume notice"
                      className="cursor-pointer rounded p-0.5 text-pink-200 hover:bg-pink-400/20"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : null}
              </div>
            </HudCard>
          </motion.div>

          {/* Contact Form Card */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <HudCard accent="cyan" tilt3d={false} className="p-6 sm:p-7">
              <div className="mb-5 border-b border-white/10 pb-4">
                <div className="font-mono-code text-xs tracking-widest text-cyan-300 uppercase">
                  TRANSMIT_MESSAGE.EXE
                </div>
                <h3 className="font-display mt-1 text-lg font-bold text-white sm:text-xl">
                  Send a Direct Message
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  Fill out the form below to open a prefilled email addressed to{' '}
                  <span className="text-cyan-200">{CONTACT_INFO.email}</span>.
                </p>
              </div>

              <ContactForm />
            </HudCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
