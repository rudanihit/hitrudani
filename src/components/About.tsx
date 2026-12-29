import { motion } from 'framer-motion';
import { Award, Building2, GraduationCap, Languages, MapPin } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, ABOUT_PARAGRAPHS, PROFILE } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './ui/SpotlightCard';

const highlightIcons = [GraduationCap, Award, Building2, MapPin];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="Building practical software with clean architecture and care."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Narrative Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="rounded-3xl p-6 sm:p-8" spotlightSize={420}>
              <div
                aria-hidden="true"
                className="bg-dots bento-dots-mask pointer-events-none absolute inset-0"
              />
              <div className="relative space-y-4">
                {ABOUT_PARAGRAPHS.map((paragraph, i) => (
                  <p
                    key={i}
                    className="text-base leading-[1.8] text-[var(--fg-secondary)] sm:text-[1.03rem]"
                  >
                    {paragraph}
                  </p>
                ))}

                {/* Languages bar from resume */}
                <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-[var(--border)] pt-5 text-sm">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[var(--fg)]">
                    <Languages className="h-4 w-4 text-[var(--accent-bright)]" />
                    Languages:
                  </span>
                  {PROFILE.languages.map((lang) => (
                    <span
                      key={lang}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-0.5 font-mono text-xs font-medium text-[var(--fg-secondary)]"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Highlight Grid */}
          <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const Icon = highlightIcons[idx] ?? Award;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SpotlightCard className="group rounded-2xl p-5" spotlightSize={260}>
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent-bright)] shadow-inner transition-transform duration-200 group-hover:scale-105">
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--fg-muted)]">
                          {item.label}
                        </p>
                        <p className="mt-1 text-[0.98rem] font-semibold leading-snug text-[var(--highlight)]">
                          {item.value}
                        </p>
                        <p className="mt-0.5 text-xs text-[var(--fg-secondary)]">{item.meta}</p>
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
