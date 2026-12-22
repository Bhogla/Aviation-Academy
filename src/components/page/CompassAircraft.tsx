'use client';

import { useRef } from 'react';
import Image from 'next/image';
import {
  m,
  LazyMotion,
  domAnimation,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';

const ENTRANCE_EASE = [0.16, 1, 0.3, 1] as const;

export default function CompassAircraft() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -30]);

  return (
    <LazyMotion features={domAnimation}>
      <div ref={ref} className="pointer-events-none absolute -top-4 right-0 hidden select-none lg:block" aria-hidden>
        <m.div
          style={reduce ? undefined : { y: parallaxY }}
          initial={reduce ? undefined : { opacity: 0, x: 40, y: 28, scale: 0.96 }}
          whileInView={reduce ? undefined : { opacity: 1, x: 0, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: ENTRANCE_EASE as unknown as number[] }}
        >
          <m.div
            animate={reduce ? undefined : { y: [0, -7, 0], rotate: [0, -0.6, 0] }}
            transition={{ duration: 6, ease: 'easeInOut', repeat: Infinity }}
          >
            <Image
              src="/images/about/pilots-compass-aircraft.webp"
              alt="Commercial aircraft climbing after take-off"
              width={759}
              height={359}
              loading="lazy"
              className="h-auto max-w-[380px] will-change-transform"
              style={{ filter: 'drop-shadow(0 18px 28px rgba(24, 57, 97, 0.18))' }}
            />
          </m.div>
        </m.div>
      </div>
    </LazyMotion>
  );
}
