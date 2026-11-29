'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { m, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { cn } from '@/lib/cn';

interface FlyingPlaneProps {
  /** Transparent cut-out of the aircraft, nose pointing right. */
  src?: string;
  width?: number;
  height?: number;
  className?: string;
  /** Width cap for the plane itself (Tailwind max-w-* class). */
  maxWidthClass?: string;
  /**
   * When the fly-in starts and finishes, as Framer Motion scroll offsets.
   * Default: starts as the plane enters the bottom of the screen, lands at the centre.
   * Near the end of a page use an earlier finish (e.g. 'start 0.6') so it always lands.
   */
  offset?: ScrollOffset;
}

type ScrollOffset = NonNullable<Parameters<typeof useScroll>[0]>['offset'];

const DEFAULT_OFFSET: ScrollOffset = ['start end', 'center center'];

/**
 * Decorative plane that flies in from the left as the section scrolls into view,
 * climbs, levels off, then floats gently in place. Purely visual (aria-hidden).
 * Renders nothing if the image is missing, so the page never shows a broken image.
 */
export default function FlyingPlane({
  src = '/images/about/plane.webp',
  width = 1600,
  height = 380,
  className,
  maxWidthClass = 'max-w-4xl',
  offset = DEFAULT_OFFSET,
}: FlyingPlaneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [failed, setFailed] = useState(false);

  // 0 when the plane's box enters at the bottom of the screen, 1 when it reaches the centre.
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const p = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: 0.4 });

  const x = useTransform(p, [0, 1], ['-55vw', '0vw']);
  const y = useTransform(p, [0, 1], [90, 0]);
  const rotate = useTransform(p, [0, 0.75, 1], [-9, -3, 0]);
  const scale = useTransform(p, [0, 1], [0.82, 1]);
  const opacity = useTransform(p, [0, 0.2], [0, 1]);

  if (failed) return null;

  return (
    <div ref={ref} className={cn('pointer-events-none relative select-none', className)} aria-hidden>
      <m.div
        style={reduce ? undefined : { x, y, rotate, scale, opacity }}
        className={cn('mx-auto w-full will-change-transform', maxWidthClass)}
      >
        <m.div
          animate={reduce ? undefined : { y: [0, -10, 0] }}
          transition={{ duration: 6, ease: 'easeInOut', repeat: Infinity }}
        >
          <Image
            src={src}
            alt=""
            width={width}
            height={height}
            sizes="(min-width: 1024px) 896px, 100vw"
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-auto w-full drop-shadow-[0_28px_30px_rgba(10,31,68,0.28)]"
          />
        </m.div>
      </m.div>
    </div>
  );
}
