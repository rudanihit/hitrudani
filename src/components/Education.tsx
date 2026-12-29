import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './ui/SpotlightCard';
import { TracingRail } from './ui/TracingRail';

export function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--border-strong)] to-transparent"
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="Education"
          title="Academic background in engineering and computer science."
        />

        <div className="mt-12">
          <TracingRail>
            <div className="space-y-5">
              {EDUCATION.map((edu, idx) => (
                <motion.article
                  key={edu.degree}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.48, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  className="relative pl-12 md:pl-16"
                >
                  <div
                    aria-hidden="true"
                    className={`absolute top-7 left-[9px] flex h-4 w-4 items-center justify-center rounded-full border-2 bg-[var(--bg)] md:left-[17px] ${
                      edu.current
                        ? 'border-[var(--accent-bright)] shadow-[0_0_0_4px_var(--accent-soft)]'
                        : 'border-[var(--border-strong)]'
                    }`}
                  >
                    {edu.current && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-bright)]" />
                    )}
                  </div>

                  <SpotlightCard className="rounded-2xl p-6" spotlightSize={360}>
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                      <div className="flex items-start gap-4">
                        <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent-bright)] sm:flex">
                          <GraduationCap className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs text-[var(--accent-bright)]">
                              {edu.period}
                            </span>
                            {edu.extra && (
                              <span className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--fg-secondary)]">
                                {edu.extra}
                              </span>
                            )}
                          </div>
                          <h3 className="mt-1.5 text-lg font-semibold tracking-[-0.02em] text-[var(--highlight)]">
                            {edu.degree}
                          </h3>
                          <p className="mt-1 text-sm text-[var(--fg-secondary)]">
                            {edu.institution}
                          </p>
                          <p className="mt-0.5 text-xs text-[var(--fg-muted)]">{edu.board}</p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-baseline gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-4 py-2.5 sm:flex-col sm:items-end sm:gap-0.5">
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[var(--fg-muted)]">
                          {edu.scoreLabel}
                        </span>
                        <span className="text-lg font-semibold tracking-tight text-[var(--fg)]">
                          {edu.scoreValue}
                        </span>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.article>
              ))}
            </div>
          </TracingRail>
        </div>
      </div>
    </section>
  );
}
