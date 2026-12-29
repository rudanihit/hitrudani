import { motion } from 'framer-motion';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeaderProps) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
      className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <div
        className={`mb-4 inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-1 text-[11px] font-medium tracking-[0.14em] uppercase backdrop-blur-sm ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span className="font-mono text-[var(--accent-bright)]">{index}</span>
        <span className="h-2.5 w-px bg-[var(--border-strong)]" />
        <span className="text-[var(--fg-muted)]">{eyebrow}</span>
      </div>
      <h2 className="text-3xl font-semibold tracking-[-0.032em] text-[var(--highlight)] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.11]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[var(--fg-secondary)] sm:text-[1.05rem]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
