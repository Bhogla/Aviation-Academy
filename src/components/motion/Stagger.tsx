'use client';

import { m, LazyMotion, domAnimation, type Variants } from 'framer-motion';
import { ease, dur, stagger as staggerDelay, viewport } from '@/lib/motion';

type RevealVariant = 'fade-up' | 'fade' | 'scale-in' | 'slide-left' | 'slide-right';

const ITEM_VARIANTS: Record<RevealVariant, Variants> = {
  'fade-up':    { hidden: { opacity: 0, y: 16  }, visible: { opacity: 1, y: 0  } },
  'fade':       { hidden: { opacity: 0         }, visible: { opacity: 1       } },
  'scale-in':   { hidden: { opacity: 0, scale: 0.96 }, visible: { opacity: 1, scale: 1 } },
  'slide-left': { hidden: { opacity: 0, x: -24 }, visible: { opacity: 1, x: 0 } },
  'slide-right':{ hidden: { opacity: 0, x: 24  }, visible: { opacity: 1, x: 0 } },
};

interface StaggerProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'ul' | 'ol' | 'dl';
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  variant?: RevealVariant;
  as?: 'div' | 'li' | 'article' | 'dt' | 'dd';
}

const makeContainerVariants = (delay: number): Variants => ({
  hidden:  {},
  visible: {
    transition: {
      staggerChildren: staggerDelay,
      delayChildren:   delay,
    },
  },
});

/** Parent that staggers its StaggerItem children into view. */
export function Stagger({ children, className, delay = 0, as = 'div' }: StaggerProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Tag = (m as any)[as] as typeof m.div;
  return (
    <LazyMotion features={domAnimation}>
      <Tag
        className={className}
        variants={makeContainerVariants(delay)}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        {children}
      </Tag>
    </LazyMotion>
  );
}

/** Child of Stagger. Inherits stagger timing from the parent. */
export function StaggerItem({
  children,
  className,
  variant = 'fade-up',
  as = 'div',
}: StaggerItemProps) {
  const v = ITEM_VARIANTS[variant];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Tag = (m as any)[as] as typeof m.div;
  return (
    <Tag
      className={className}
      variants={v}
      transition={{ duration: dur.enter, ease: ease.out }}
    >
      {children}
    </Tag>
  );
}
