import { motion } from 'framer-motion';
import { Briefcase, Calendar, ExternalLink, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './ui/SpotlightCard';
import { TracingRail } from './ui/TracingRail';

export function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--border-strong)] to-transparent"
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="Experience"
          title="Hands-on engineering experience across backend & frontend."
          description="Internships focused on building secure RESTful services, transaction-safe workflows, and responsive web interfaces."
        />

        <div className="mt-14">
          <TracingRail>
            <div className="space-y-8">
              {EXPERIENCES.map((exp, idx) => (
                <motion.article
                  key={`${exp.company}-${exp.role}`}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.22 }}
                  transition={{ duration: 0.54, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="relative pl-12 md:pl-16"
                >
                  {/* Timeline Node with subtle halo */}
                  <div
                    aria-hidden="true"
                    className="absolute top-7 left-[9px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--accent-bright)] bg-[var(--bg)] shadow-[0_0_0_4px_var(--accent-soft)] md:left-[17px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-bright)]" />
                  </div>

                  <SpotlightCard className="rounded-2xl p-6 sm:p-8" spotlightSize={420}>
                    <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-start">
                      <div>
                        <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-[var(--accent-bright)]">
                          <Briefcase className="h-3.5 w-3.5" />
                          <span>{exp.company}</span>
                          <span className="text-[var(--fg-muted)]">·</span>
                          <span className="text-[var(--fg-muted)]">{exp.mode}</span>
                        </div>
                        <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-[var(--highlight)] sm:text-2xl">
                          {exp.role}
                        </h3>
                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-[var(--fg-secondary)]">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5 text-[var(--fg-muted)]" />
                            {exp.duration}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-[var(--fg-muted)]" />
                            {exp.mode} ({exp.location})
                          </span>
                        </div>
                      </div>

                      {exp.liveDemoUrl && (
                        <a
                          href={exp.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex shrink-0 items-center gap-2 self-start overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] px-4 py-2 text-xs font-semibold text-[var(--accent-bright)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-bright)]/60 hover:bg-[var(--accent)] hover:text-white"
                        >
                          <span>{exp.liveDemoLabel ?? 'Live Demo'}</span>
                          <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      )}
                    </div>

                    {/* Responsibilities */}
                    <ul className="mt-5 space-y-2.5">
                      {exp.responsibilities.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-[0.95rem]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-bright)]/80" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Stack */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11.5px] font-medium text-[var(--fg-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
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
