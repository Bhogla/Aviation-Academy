'use client';

import { m, LazyMotion, domAnimation } from 'framer-motion';
import { ease, dur } from '@/lib/motion';

interface HeroSequenceProps {
  /**
   * Direct children are animated in order: index 0 first, each following
   * child after a small stagger. Wrap each logical "slot" in a single element.
   *
   * Rule 5: the h1 must NOT start at opacity:0 — pass it in a slot that only
   * uses a y transform (animateOpacity=false slot), or animate it via CSS.
   */
  children: React.ReactNode;
  className?: string;
  /** Delay before the first child starts (seconds). */
  initialDelay?: number;
  /** Per-child offset (seconds). Default 0.12. */
  stagger?: number;
}

const containerVariants = (initialDelay: number, stagger: number) => ({
  hidden:  {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren:   initialDelay,
    },
  },
});

const childVariants = {
  hidden:  { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0  },
};

/**
 * Staggers its direct children on page load (not scroll-triggered).
 * Respects MotionConfig reducedMotion="user" at root.
 */
export function HeroSequence({
  children,
  className,
  initialDelay = 0.1,
  stagger: staggerVal = 0.12,
}: HeroSequenceProps) {
  return (
    <LazyMotion features={domAnimation}>
      <m.div
        className={className}
        variants={containerVariants(initialDelay, staggerVal)}
        initial="hidden"
        animate="visible"
      >
        {children}
      </m.div>
    </LazyMotion>
  );
}

/**
 * A single slot inside HeroSequence.
 * Use animateY=false for the h1 (preserves opacity=1 at all times, moves y only).
 */
interface HeroSlotProps {
  children: React.ReactNode;
  className?: string;
  /** When true, only animates y (not opacity). Use for the LCP h1. */
  yOnly?: boolean;
}

const yOnlyVariants = {
  hidden:  { y: 12 },
  visible: { y: 0  },
};

export function HeroSlot({ children, className, yOnly = false }: HeroSlotProps) {
  return (
    <m.div
      className={className}
      variants={yOnly ? yOnlyVariants : childVariants}
      transition={{ duration: dur.hero, ease: ease.out }}
    >
      {children}
    </m.div>
  );
}
