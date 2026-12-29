import { useEffect, useState } from 'react';
import { Clock, Github, Linkedin, Mail } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

function formatIstTime(): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return '';
  }
}

export function Footer() {
  const year = new Date().getFullYear();
  const [istTime, setIstTime] = useState<string>(() => formatIstTime());

  useEffect(() => {
    const id = window.setInterval(() => setIstTime(formatIstTime()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <footer className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--bg-subtle)]/65">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-2)]/55 to-transparent"
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Brand + Ahmedabad Live Clock */}
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-[0.08em] text-[var(--fg)]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] font-mono text-xs font-bold text-[var(--accent-bright)]">
                HR
              </span>
              <span>{PROFILE.shortLogo}</span>
            </a>
            <p className="mt-2.5 text-sm font-medium text-[var(--highlight)]">{PROFILE.role}</p>
            {istTime && (
              <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--fg-muted)]">
                <Clock className="h-3 w-3 text-[var(--accent-bright)]" />
                <span>Ahmedabad, IN · {istTime} IST</span>
              </p>
            )}
          </div>

          {/* Nav Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2.5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-bright)]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Hit Rudani"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-bright)]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-[var(--border)] pt-6 text-xs text-[var(--fg-muted)] sm:flex-row sm:items-center">
          <p>© {year} {PROFILE.name}. All rights reserved.</p>
          <p>Designed &amp; Developed by Hit Rudani.</p>
        </div>
      </div>
    </footer>
  );
}
