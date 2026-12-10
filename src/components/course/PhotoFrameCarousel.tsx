'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

interface Slide {
  src: string;
  alt: string;
}

interface PhotoFrameCarouselProps {
  slides: Slide[];
  chip?: { title: string; text: string };
  interval?: number;
}

export default function PhotoFrameCarousel({
  slides,
  chip,
  interval = 5000,
}: PhotoFrameCarouselProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [visible, setVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const epochRef = useRef(0);
  const [epoch, setEpoch] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry?.isIntersecting ?? false),
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const advance = useCallback(() => {
    setActive((prev) => (prev + 1) % slides.length);
    epochRef.current += 1;
    setEpoch(epochRef.current);
  }, [slides.length]);

  const running = !reducedMotion && !paused && visible;

  useEffect(() => {
    if (!running) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }
    epochRef.current += 1;
    setEpoch(epochRef.current);
    timerRef.current = setInterval(advance, interval);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [running, advance, interval]);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto w-full max-w-md"
      aria-label="Photos from Future Wings Aviation Academy"
    >
      <div
        className="absolute -right-3 -top-3 h-full w-full rounded-[var(--radius-xl)] border-2 border-dashed border-sky-300"
        aria-hidden
      />

      <div
        className="relative overflow-hidden rounded-[var(--radius-xl)] bg-sky-100 shadow-[var(--shadow-lg)]"
        style={{ aspectRatio: '4/5' }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {slides.map((slide, i) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            width={900}
            height={1125}
            loading={i === 0 ? 'eager' : 'lazy'}
            fetchPriority={i === 0 ? 'high' : undefined}
            aria-hidden={i !== active}
            className="absolute inset-0 h-full w-full object-cover"
            style={{
              opacity: i === active ? 1 : 0,
              transition: reducedMotion ? 'none' : 'opacity 600ms ease-in-out',
            }}
          />
        ))}

        {!reducedMotion && (
          <div
            className="absolute inset-x-0 top-0 z-10 h-0.5"
            style={{ backgroundColor: 'rgba(255,255,255,0.25)' }}
            aria-hidden="true"
          >
            <div
              key={epoch}
              className="h-full bg-sky-600"
              style={{
                animation: running ? `progress-fill ${interval}ms linear forwards` : 'none',
                width: running ? undefined : '0%',
              }}
            />
          </div>
        )}
      </div>

      {chip && (
        <div className="absolute -bottom-5 left-4 right-4 rounded-[var(--radius-lg)] bg-canvas px-4 py-3 shadow-[var(--shadow-md)] sm:right-auto">
          <p className="text-sm font-semibold text-navy-700">{chip.title}</p>
          <p className="text-xs text-ink-muted">{chip.text}</p>
        </div>
      )}
    </div>
  );
}
