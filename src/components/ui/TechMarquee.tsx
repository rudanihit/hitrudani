import { Code2, Database, Layers, Lock, Server, Wrench } from 'lucide-react';

const STACK_ITEMS = [
  { name: 'JavaScript (ES6+)', icon: Code2 },
  { name: 'Node.js', icon: Server },
  { name: 'Express.js', icon: Server },
  { name: 'React.js', icon: Layers },
  { name: 'PHP', icon: Code2 },
  { name: 'MongoDB', icon: Database },
  { name: 'Mongoose', icon: Database },
  { name: 'MySQL', icon: Database },
  { name: 'PostgreSQL', icon: Database },
  { name: 'JWT Auth', icon: Lock },
  { name: 'Tailwind CSS', icon: Layers },
  { name: 'Cloudinary', icon: Wrench },
  { name: 'AWS S3', icon: Wrench },
  { name: 'Multer', icon: Wrench },
  { name: 'Postman', icon: Wrench },
  { name: 'Git & GitHub', icon: Wrench },
  { name: 'Netlify', icon: Wrench },
];

/**
 * Inspired by Magic UI Marquee:
 * Seamless dual-copy infinite ticker with soft edge fade and pause-on-hover.
 */
export function TechMarquee() {
  const track = [...STACK_ITEMS, ...STACK_ITEMS];

  return (
    <div
      aria-label="Core technology stack"
      className="marquee-wrapper relative overflow-hidden border-y border-[var(--border)] bg-[var(--bg-subtle)]/50 py-5"
    >
      {/* Left & Right gradient fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[var(--bg)] to-transparent sm:w-32"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[var(--bg)] to-transparent sm:w-32"
      />

      <div className="animate-marquee items-center gap-3">
        {track.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={`${item.name}-${idx}`}
              aria-hidden={idx >= STACK_ITEMS.length}
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-4 py-2 text-xs font-medium text-[var(--fg-secondary)] transition-colors duration-200 hover:border-[var(--accent-bright)]/45 hover:text-[var(--fg)]"
            >
              <Icon className="h-3.5 w-3.5 text-[var(--accent-bright)]/80 transition-transform duration-200 group-hover:scale-110" />
              <span className="whitespace-nowrap font-mono">{item.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
