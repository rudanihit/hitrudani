import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import {
  EXPERIENCES,
  NAV_ITEMS,
  PROFILE,
  RESUME_FILENAME,
  RESUME_PATH,
} from '../../data/portfolioData';
import type { Theme } from '../../hooks/useTheme';

interface CommandItem {
  id: string;
  group: 'Navigation' | 'Actions' | 'Links';
  label: string;
  hint: string;
  icon: React.ElementType;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: Theme;
  onToggleTheme: () => void;
}

/**
 * Inspired by shadcn/ui Command (cmdk):
 * Instant Ctrl+K / Cmd+K palette for jumping to sections and triggering actions.
 */
export function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const veloopDemo = EXPERIENCES[0]?.liveDemoUrl;

  const items = useMemo<CommandItem[]>(() => {
    const navCommands: CommandItem[] = NAV_ITEMS.map((item) => ({
      id: `nav-${item.id}`,
      group: 'Navigation',
      label: `Go to ${item.label}`,
      hint: `#${item.id}`,
      icon: ArrowRight,
      action: () => {
        const el = document.getElementById(item.id);
        el?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    }));

    const actionCommands: CommandItem[] = [
      {
        id: 'action-resume',
        group: 'Actions',
        label: 'Download Resume (PDF)',
        hint: 'Hit_Rudani_Resume.pdf',
        icon: Download,
        action: () => {
          const a = document.createElement('a');
          a.href = RESUME_PATH;
          a.download = RESUME_FILENAME;
          document.body.appendChild(a);
          a.click();
          a.remove();
          onClose();
        },
      },
      {
        id: 'action-email',
        group: 'Actions',
        label: 'Copy Email Address',
        hint: PROFILE.email,
        icon: Copy,
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
          setCopiedNotice(true);
          window.setTimeout(() => {
            setCopiedNotice(false);
            onClose();
          }, 700);
        },
      },
      {
        id: 'action-theme',
        group: 'Actions',
        label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        hint: 'Theme',
        icon: theme === 'dark' ? Sun : Moon,
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
    ];

    const linkCommands: CommandItem[] = [
      {
        id: 'link-github',
        group: 'Links',
        label: 'Open GitHub Profile',
        hint: '@rudanihit',
        icon: Github,
        action: () => {
          window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'link-linkedin',
        group: 'Links',
        label: 'Open LinkedIn Profile',
        hint: 'Hit Rudani',
        icon: Linkedin,
        action: () => {
          window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      ...(veloopDemo
        ? [
            {
              id: 'link-veloop',
              group: 'Links' as const,
              label: 'Open VEloop Rewards Live Demo',
              hint: 'Render',
              icon: ExternalLink,
              action: () => {
                window.open(veloopDemo, '_blank', 'noopener,noreferrer');
                onClose();
              },
            },
          ]
        : []),
    ];

    return [...navCommands, ...actionCommands, ...linkCommands];
  }, [onClose, onToggleTheme, theme, veloopDemo]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.hint.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose, filtered, activeIndex]);

  const groups = useMemo(() => {
    const map = new Map<string, { item: CommandItem; flatIndex: number }[]>();
    filtered.forEach((item, flatIndex) => {
      const list = map.get(item.group) ?? [];
      list.push({ item, flatIndex });
      map.set(item.group, list);
    });
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[14vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command menu"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--fg-muted)]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or jump to a section..."
                className="w-full bg-transparent text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:outline-none"
              />
              <kbd className="hidden rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--fg-muted)] sm:inline">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[340px] overflow-y-auto p-2">
              {copiedNotice ? (
                <div className="px-4 py-8 text-center text-sm font-medium text-emerald-400">
                  Copied {PROFILE.email} to clipboard!
                </div>
              ) : filtered.length === 0 ? (
                <div className="px-4 py-8 text-center text-sm text-[var(--fg-muted)]">
                  No matching commands found.
                </div>
              ) : (
                groups.map(([groupName, entries]) => (
                  <div key={groupName} className="mb-2 last:mb-0">
                    <p className="px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--fg-muted)]">
                      {groupName}
                    </p>
                    {entries.map(({ item, flatIndex }) => {
                      const Icon = item.icon;
                      const isActive = flatIndex === activeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(flatIndex)}
                          onClick={item.action}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                            isActive
                              ? 'bg-[var(--accent-soft)] text-[var(--fg)]'
                              : 'text-[var(--fg-secondary)] hover:text-[var(--fg)]'
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <Icon
                              className={`h-4 w-4 ${
                                isActive ? 'text-[var(--accent-bright)]' : 'text-[var(--fg-muted)]'
                              }`}
                            />
                            <span className="font-medium">{item.label}</span>
                          </span>
                          <span className="font-mono text-[11px] text-[var(--fg-muted)]">
                            {item.hint}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg-subtle)]/70 px-4 py-2 font-mono text-[10.5px] text-[var(--fg-muted)]">
              <span>↑↓ navigate · ↵ select</span>
              <span>Hit Rudani Portfolio</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
