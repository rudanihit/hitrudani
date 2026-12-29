import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Inspired by Magic UI ScrollProgress:
 * Smooth spring-linked scroll progress hairline pinned to top of viewport.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[var(--accent)] via-[var(--accent-bright)] to-[var(--accent-2)]"
    />
  );
}
