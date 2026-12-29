import { motion } from 'framer-motion';
import {
  Code2,
  Cpu,
  Database,
  LayoutTemplate,
  Server,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './ui/SpotlightCard';

const iconMap: Record<SkillCategory['icon'], React.ElementType> = {
  layout: LayoutTemplate,
  server: Server,
  database: Database,
  shield: ShieldCheck,
  wrench: Wrench,
  code: Code2,
  cpu: Cpu,
  sparkles: Sparkles,
};

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--border-strong)] to-transparent"
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Technical Skills"
          title="Tools, frameworks, and foundations I work with."
          description="Grouped by domain from hands-on full-stack projects, internships, and core Information Technology coursework."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = iconMap[category.icon];
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.48, delay: idx * 0.045, ease: [0.22, 1, 0.36, 1] }}
                className={category.span ?? 'lg:col-span-2'}
              >
                <SpotlightCard
                  className="group flex h-full flex-col rounded-2xl p-6"
                  spotlightSize={300}
                >
                  <div
                    aria-hidden="true"
                    className="bg-dots bento-dots-mask pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <div className="relative flex h-full flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent-bright)] transition-transform duration-200 group-hover:scale-105">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-0.5 font-mono text-[10.5px] text-[var(--fg-muted)]">
                        {category.items.length}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-[var(--highlight)]">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-secondary)]">
                      {category.description}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-2 pt-1">
                      {category.items.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-xs font-medium text-[var(--fg)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-bright)]/45 hover:bg-[var(--accent-soft)]"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
