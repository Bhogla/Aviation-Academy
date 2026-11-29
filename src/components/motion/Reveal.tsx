'use client';

import { m, LazyMotion, domAnimation, type Variants } from 'framer-motion';
import { ease, dur, viewport } from '@/lib/motion';

export type RevealVariant = 'fade-up' | 'fade' | 'scale-in' | 'slide-left' | 'slide-right';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: RevealVariant;
  as?: 'div' | 'section' | 'li' | 'article';
}

const VARIANTS: Record<RevealVariant, Variants> = {
  'fade-up': {
    hidden:  { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0  },
  },
  'fade': {
    hidden:  { opacity: 0 },
    visible: { opacity: 1 },
  },
  'scale-in': {
    hidden:  { opacity: 0, scale: 0.96 },
    visible: { opacity: 1, scale: 1    },
  },
  'slide-left': {
    hidden:  { opacity: 0, x: -24 },
    visible: { opacity: 1, x: 0   },
  },
  'slide-right': {
    hidden:  { opacity: 0, x: 24 },
    visible: { opacity: 1, x: 0  },
  },
};

/** Scroll-triggered reveal. Runs once; respects MotionConfig reducedMotion. */
export default function Reveal({
  children,
  className,
  delay = 0,
  variant = 'fade-up',
  as = 'div',
}: RevealProps) {
  const v = VARIANTS[variant];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Tag = (m as any)[as] as typeof m.div;

  return (
    <LazyMotion features={domAnimation}>
      <Tag
        className={className}
        variants={v}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        transition={{ duration: dur.enter, ease: ease.out, delay }}
      >
        {children}
      </Tag>
    </LazyMotion>
  );
}
