'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Star } from 'lucide-react';
import { STATS } from '@/data/site';
import Container from '@/components/ui/Container';
import { Stagger, StaggerItem } from '@/components/motion/Stagger';

/**
 * Real values are rendered in the HTML (SEO, no-JS, reduced motion).
 * With JS, values below the fold reset to 0 and count up once they scroll into view.
 */
function StatValue({ value, symbol }: { value: string; symbol: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const target = parseFloat(value);
  const decimals = value.includes('.') ? 1 : 0;
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return; // already visible: keep real value
    setDisplay((0).toFixed(decimals));
    let raf = 0;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        obs.disconnect();
        const start = performance.now();
        const dur = 1400;
        const step = (now: number) => {
          const p = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setDisplay((target * eased).toFixed(decimals));
          if (p < 1) raf = requestAnimationFrame(step);
          else setDisplay(value);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [reduce, target, decimals, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      <span className="text-sky-300">{symbol}</span>
    </span>
  );
}

export default function StatsSection() {
  return (
    <section className="py-14 md:py-20" style={{ background: 'var(--grad-altitude)' }} aria-label="Key statistics">
      <Container>
        <Stagger as="dl" className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {STATS.map((stat) => (
            <StaggerItem key={stat.label} variant="fade-up" className="flex flex-col-reverse items-center text-center">
              <dt className="type-small mt-2 font-medium text-navy-200">{stat.label}</dt>
              <dd className="type-stat flex items-center gap-1 text-white">
                <StatValue value={stat.value} symbol={stat.symbol} />
                {stat.label === 'Rated by Students' && (
                  <Star size={28} className="fill-amber-400 text-amber-400" aria-label="out of 5 stars" />
                )}
              </dd>
          </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
