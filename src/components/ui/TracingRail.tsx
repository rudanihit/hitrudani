import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

interface TracingRailProps {
  children: ReactNode;
}

/**
 * Inspired by Aceternity UI TracingBeam:
 * Scroll-driven vertical gradient beam that traces smoothly down timelines.
 */
export function TracingRail({ children }: TracingRailProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div ref={containerRef} className="relative">
      {/* Static muted track */}
      <div
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-4 w-[2px] rounded-full bg-[var(--border)] md:left-6"
      />
      {/* Animated glowing beam */}
      <motion.div
        aria-hidden="true"
        style={{ scaleY }}
        className="absolute top-2 bottom-2 left-4 w-[2px] origin-top rounded-full bg-gradient-to-b from-indigo-500 via-violet-400 to-sky-400 shadow-[0_0_12px_rgba(129,140,248,0.55)] md:left-6"
      />
      {children}
    </div>
  );
}
