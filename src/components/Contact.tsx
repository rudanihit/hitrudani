import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './ui/SpotlightCard';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--border-strong)] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[340px] w-[340px] rounded-full bg-[var(--glow-1)] blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07"
          eyebrow="Contact"
          title="Have a project in mind? Let's connect."
          description="I'm always interested in discussing development opportunities, innovative projects, and collaborations."
        />

        <div className="mx-auto mt-12 max-w-2xl">
          {/* Contact Details Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4"
          >
            {/* Email Card */}
            <SpotlightCard className="rounded-2xl p-5" spotlightSize={260}>
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent-bright)]">
                    <Mail className="h-4.5 w-4.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--fg-muted)]">
                      Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block truncate text-sm font-medium text-[var(--fg)] transition-colors hover:text-[var(--accent-bright)]"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email"
                  className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 text-xs font-medium text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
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
            </SpotlightCard>

            {/* Phone Card */}
            <a href={PROFILE.phoneHref} className="block">
              <SpotlightCard className="rounded-2xl p-5" spotlightSize={260}>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent-bright)]">
                    <Phone className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--fg-muted)]">
                      Phone
                    </p>
                    <p className="text-sm font-medium text-[var(--fg)]">{PROFILE.phone}</p>
                  </div>
                </div>
              </SpotlightCard>
            </a>

            {/* Location Card */}
            <SpotlightCard className="rounded-2xl p-5" spotlightSize={260}>
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent-bright)]">
                  <MapPin className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--fg-muted)]">
                    Location
                  </p>
                  <p className="text-sm font-medium text-[var(--fg)]">{PROFILE.location}</p>
                </div>
              </div>
            </SpotlightCard>

            {/* Social Profile Buttons */}
            <div className="grid grid-cols-2 gap-3.5 pt-1">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <SpotlightCard className="rounded-2xl px-4 py-3.5" spotlightSize={200}>
                  <div className="flex items-center justify-between text-sm font-medium text-[var(--fg)]">
                    <span className="inline-flex items-center gap-2.5">
                      <Linkedin className="h-4 w-4 text-[var(--accent-bright)]" />
                      LinkedIn
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-[var(--fg-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </SpotlightCard>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <SpotlightCard className="rounded-2xl px-4 py-3.5" spotlightSize={200}>
                  <div className="flex items-center justify-between text-sm font-medium text-[var(--fg)]">
                    <span className="inline-flex items-center gap-2.5">
                      <Github className="h-4 w-4 text-[var(--fg)]" />
                      GitHub
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-[var(--fg-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </SpotlightCard>
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
