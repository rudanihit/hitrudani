import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowRight,
  Command,
  Download,
  Github,
  Linkedin,
  MapPin,
} from 'lucide-react';
import { PROFILE, RESUME_FILENAME, RESUME_PATH } from '../data/portfolioData';
import { DeveloperWorkbench } from './DeveloperWorkbench';

interface HeroProps {
  onOpenCommand: () => void;
}

export function Hero({ onOpenCommand }: HeroProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden pt-28 pb-20 lg:pt-32 lg:pb-24"
    >
      {/* Aceternity / Magic UI layered background: Grid + Soft Spotlight Beams + Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_78%_68%_at_50%_38%,black_40%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="hero-beam pointer-events-none absolute -top-32 left-[18%] h-[520px] w-[2px] rotate-[28deg] bg-gradient-to-b from-transparent via-[var(--accent)]/55 to-transparent blur-[1px]"
      />
      <div
        aria-hidden="true"
        className="hero-beam-delayed pointer-events-none absolute -top-24 right-[28%] h-[480px] w-[1.5px] rotate-[28deg] bg-gradient-to-b from-transparent via-[var(--accent-2)]/45 to-transparent blur-[1px]"
      />
      <div
        aria-hidden="true"
        className="animate-drift pointer-events-none absolute -top-24 left-[10%] h-[440px] w-[440px] rounded-full bg-[var(--glow-1)] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="animate-drift-reverse pointer-events-none absolute right-[4%] bottom-[6%] h-[380px] w-[380px] rounded-full bg-[var(--glow-2)] blur-[120px]"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/80 px-3.5 py-1.5 text-xs font-medium shadow-sm backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="shiny-text font-medium">{PROFILE.availability}</span>
            <span className="h-3 w-px bg-[var(--border-strong)]" />
            <span className="inline-flex items-center gap-1 text-[var(--fg-muted)]">
              <MapPin className="h-3 w-3" />
              Ahmedabad, IN
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.68, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl font-bold tracking-[-0.042em] text-[var(--highlight)] sm:text-5xl lg:text-[3.85rem] lg:leading-[1.05]"
          >
            <span>Hello, I'm </span>
            <span className="text-[var(--highlight)]">{PROFILE.name}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18, filter: 'blur(5px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.62, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3.5 text-xl font-semibold tracking-[-0.02em] sm:text-2xl lg:text-[1.7rem]"
          >
            <span className="text-[var(--highlight)]">{PROFILE.role}</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-base leading-[1.72] text-[var(--fg-secondary)] sm:text-[1.06rem]"
          >
            {PROFILE.heroSupporting}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 max-w-lg text-sm font-medium text-[var(--fg-muted)] sm:text-[0.95rem]"
          >
            {PROFILE.heroTagline}
          </motion.p>

          {/* CTA Buttons (Magic UI Shimmer + Tactile Press) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-xl bg-[var(--highlight)] px-5 text-sm font-semibold text-[var(--fg)] shadow-lg shadow-[rgba(201,111,66,0.20)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#d97948] hover:text-[#315f38] active:translate-y-0 active:scale-[0.98]"
            >
              <span aria-hidden="true" className="shimmer-overlay" />
              <span className="relative">Explore My Work</span>
              <ArrowDownRight className="relative h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#contact"
              className="group inline-flex h-11 items-center gap-2 rounded-xl border border-[var(--highlight)] bg-[var(--surface)] px-5 text-sm font-semibold text-[var(--highlight)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--highlight)]/10 active:translate-y-0 active:scale-[0.98]"
            >
              <span>Let's Connect</span>
              <ArrowRight className="h-4 w-4 text-[var(--fg-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[var(--accent-bright)]" />
            </a>

            <a
              href={RESUME_PATH}
              download={RESUME_FILENAME}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-[var(--highlight)] px-4 text-sm font-semibold text-[var(--highlight)] transition-colors duration-200 hover:bg-[var(--highlight)]/10"
            >
              <Download className="h-4 w-4" />
              <span>Resume</span>
            </a>
          </motion.div>

          {/* Social Links + Command Palette hint */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <div className="flex items-center gap-2.5">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                title="GitHub — @rudanihit"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-secondary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn — Hit Rudani"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-secondary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:text-[var(--accent-bright)]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>

            <span className="hidden h-4 w-px bg-[var(--border-strong)] sm:block" />

            <button
              type="button"
              onClick={onOpenCommand}
              className="hidden cursor-pointer items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)]/70 px-3 py-1.5 font-mono text-[11px] text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)] sm:inline-flex"
            >
              <span>Press</span>
              <kbd className="inline-flex items-center gap-0.5 rounded border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px] text-[var(--fg-secondary)]">
                <Command className="h-2.5 w-2.5" />K
              </kbd>
              <span>to jump anywhere</span>
            </button>
          </motion.div>
        </div>

        {/* Right Interactive Developer Visual */}
        <div className="lg:col-span-5">
          <DeveloperWorkbench />
        </div>
      </div>
    </section>
  );
}
