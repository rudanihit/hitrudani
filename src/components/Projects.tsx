import { motion } from 'framer-motion';
import { Check, ExternalLink, Github, Info } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { IceCreamPreview, YoutubeApiPreview } from './ProjectVisuals';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './ui/SpotlightCard';

export function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--border-strong)] to-transparent"
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="Featured Projects"
          title="Selected full-stack and backend engineering work."
          description="Practical applications and API architectures built with security, maintainability, and clean database design in mind."
        />

        <div className="mt-12 space-y-8">
          {PROJECTS.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            const hasLinks = Boolean(project.githubUrl || project.liveDemoUrl);

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard
                  className="group rounded-3xl p-5 sm:p-7 lg:p-8"
                  spotlightSize={520}
                >
                  <div className="grid items-stretch gap-7 lg:grid-cols-12 lg:gap-8">
                    {/* Visual Preview Panel */}
                    <div
                      className={`min-h-[290px] lg:col-span-5 ${
                        isReversed ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      {project.id === 'ice-cream-delights' ? (
                        <IceCreamPreview />
                      ) : (
                        <YoutubeApiPreview />
                      )}
                    </div>

                    {/* Project Details */}
                    <div
                      className={`flex flex-col justify-between lg:col-span-7 ${
                        isReversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--accent-bright)]">
                            {project.category}
                          </span>
                          <span className="font-mono text-xs text-[var(--fg-muted)]">
                            {project.year}
                          </span>
                        </div>

                        <h3 className="mt-4 text-2xl font-semibold tracking-[-0.025em] text-[var(--fg)] sm:text-[1.85rem]">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[var(--fg-muted)]">
                          {project.subtitle}
                        </p>

                        <p className="mt-4 text-sm leading-[1.74] text-[var(--fg-secondary)] sm:text-[0.98rem]">
                          {project.description}
                        </p>

                        {/* Key Features */}
                        <div className="mt-5">
                          <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--fg-muted)]">
                            Key Features
                          </h4>
                          <ul className="mt-3 grid gap-x-5 gap-y-2 sm:grid-cols-2">
                            {project.features.map((feat) => (
                              <li
                                key={feat}
                                className="flex items-start gap-2 text-[13.5px] leading-snug text-[var(--fg-secondary)]"
                              >
                                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-bright)]" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Tech Badges + Real Links Only */}
                      <div className="mt-7 border-t border-[var(--border)] pt-5">
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11.5px] font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent-bright)]/45"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {hasLinks ? (
                          <div className="mt-5 flex flex-wrap items-center gap-3">
                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--fg)] transition-colors hover:border-[var(--accent-bright)]/50 hover:text-[var(--accent-bright)]"
                              >
                                <Github className="h-3.5 w-3.5" />
                                <span>View Source</span>
                              </a>
                            )}
                            {project.liveDemoUrl && (
                              <a
                                href={project.liveDemoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-bright)]"
                              >
                                <span aria-hidden="true" className="shimmer-overlay" />
                                <span className="relative">Live Demo</span>
                                <ExternalLink className="relative h-3.5 w-3.5" />
                              </a>
                            )}
                          </div>
                        ) : (
                          <div className="mt-4 flex items-center gap-2 text-xs text-[var(--fg-muted)]">
                            <Info className="h-3.5 w-3.5 shrink-0" />
                            <span>
                              Repository and live deployment links are not listed on the resume —
                              available upon request.
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
