import { motion } from 'framer-motion';
import { Award, BadgeCheck, Rocket, Users } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './ui/SpotlightCard';

const achievementIcons = [Users, Rocket];

export function Certifications() {
  return (
    <section id="achievements" className="relative py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--border-strong)] to-transparent"
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="Certifications & Achievements"
          title="Continuous learning and campus leadership."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {/* Certification Card */}
          <div className="lg:col-span-5">
            {CERTIFICATIONS.map((cert) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <SpotlightCard
                  className="flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7"
                  spotlightSize={320}
                >
                  <div
                    aria-hidden="true"
                    className="bg-dots bento-dots-mask pointer-events-none absolute inset-0"
                  />
                  <div className="relative">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent-bright)]">
                        <BadgeCheck className="h-5 w-5" />
                      </div>
                      <span className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--fg-muted)]">
                        {cert.tag}
                      </span>
                    </div>
                    <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-[var(--highlight)]">
                      {cert.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg-secondary)]">
                      {cert.summary}
                    </p>
                  </div>

                  <div className="relative mt-6 flex items-center gap-2 border-t border-[var(--border)] pt-4 font-mono text-[11px] text-[var(--fg-muted)]">
                    <Award className="h-3.5 w-3.5 text-[var(--accent-bright)]" />
                    <span>Verified on attached resume</span>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>

          {/* Achievements */}
          <div className="grid gap-4 lg:col-span-7">
            {ACHIEVEMENTS.map((item, idx) => {
              const Icon = achievementIcons[idx] ?? Award;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SpotlightCard className="rounded-2xl p-6" spotlightSize={320}>
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent-bright)]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-bright)]">
                          {item.meta}
                        </span>
                        <h3 className="mt-1 text-lg font-semibold tracking-[-0.015em] text-[var(--highlight)]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-secondary)]">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
