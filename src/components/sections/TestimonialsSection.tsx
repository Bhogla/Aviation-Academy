'use client';

import { useRef, useState, useCallback } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import Container from '@/components/ui/Container';
import Kicker from '@/components/ui/Kicker';
import SectionHeading from '@/components/ui/SectionHeading';
import { FEATURED_TESTIMONIAL, CAROUSEL_TESTIMONIALS } from '@/data/testimonials';
import { cn } from '@/lib/cn';

function Avatar({ name, photoFile, large = false }: { name: string; photoFile: string | null; large?: boolean }) {
  const size = large ? 'w-16 h-16 md:w-[72px] md:h-[72px]' : 'w-14 h-14';
  if (photoFile) {
    return (
      <div className={cn('relative shrink-0 overflow-hidden rounded-full ring-2 ring-white/30', size)}>
        <Image
          src={`/images/photos/${photoFile.replace(/\.(jpe?g|png)$/, '.webp')}`}
          alt={`${name}`}
          fill
          className="object-cover object-top"
          sizes="72px"
        />
      </div>
    );
  }
  const initials = name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();
  return (
    <div className={cn('flex shrink-0 items-center justify-center rounded-full bg-sky-100', size)}>
      <span className="type-h4 text-navy-700 font-bold">{initials}</span>
    </div>
  );
}

export default function TestimonialsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const COUNT = CAROUSEL_TESTIMONIALS.length;

  const scroll = useCallback((dir: 'prev' | 'next') => {
    const container = scrollRef.current;
    if (!container) return;
    const cardWidth = container.firstElementChild?.clientWidth ?? 320;
    const next = dir === 'next' ? Math.min(active + 1, COUNT - 1) : Math.max(active - 1, 0);
    container.scrollTo({ left: next * (cardWidth + 16), behavior: 'smooth' });
    setActive(next);
  }, [active, COUNT]);

  return (
    <section
      className="py-16 md:py-24"
      style={{ background: 'var(--grad-sky)' }}
      aria-label="Student testimonials"
    >
      <Container>
        <div className="text-center mb-12">
          <Kicker>STUDENT STORIES</Kicker>
          <SectionHeading className="mt-3 text-balance">
            They started where you are now.
          </SectionHeading>
        </div>

        {/* Featured testimonial */}
        <div
          className="rounded-[var(--radius-xl)] p-8 md:p-10 mb-10 relative overflow-hidden"
          style={{ background: 'var(--grad-altitude)' }}
        >
          <Quote size={40} className="mb-5 fill-current text-sky-400/60 md:absolute md:right-8 md:top-8 md:mb-0 md:h-12 md:w-12" aria-hidden />
          <div className="max-w-3xl">
            <p className="type-body-lg text-navy-100 leading-relaxed mb-8 text-pretty italic">
              &ldquo;{FEATURED_TESTIMONIAL.shortText}&rdquo;
            </p>
            <div className="flex items-center gap-4">
              <Avatar name={FEATURED_TESTIMONIAL.name} photoFile={FEATURED_TESTIMONIAL.photoFile} large />
              <div>
                <p className="type-h4 text-white">{FEATURED_TESTIMONIAL.name}</p>
                <p className="type-small text-sky-300">{FEATURED_TESTIMONIAL.tagline}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 -mx-5 px-5 scroll-px-5 md:mx-0 md:px-0 md:scroll-px-0 scrollbar-none"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          onScroll={(e) => {
            const container = e.currentTarget;
            const cardWidth = container.firstElementChild?.clientWidth ?? 320;
            setActive(Math.round(container.scrollLeft / (cardWidth + 16)));
          }}
          aria-label="More student stories"
          aria-live="polite"
          aria-atomic={false}
        >
          {CAROUSEL_TESTIMONIALS.map((t, i) => (
            <div
              key={t.id}
              className="flex flex-col shrink-0 w-[85vw] md:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)] snap-start
                bg-canvas rounded-[var(--radius-xl)] p-6 border border-line
                hover:border-sky-300 hover:shadow-[var(--shadow-md)] transition-all duration-200"
              aria-roledescription="slide"
              aria-label={`Testimonial ${i + 1} of ${COUNT}: ${t.name}`}
            >
              <Quote size={24} className="text-sky-300 fill-current mb-4" aria-hidden />
              <p className="type-small text-ink-muted text-pretty mb-6 line-clamp-5">&ldquo;{t.shortText}&rdquo;</p>
              <div className="flex items-center gap-3 mt-auto">
                <Avatar name={t.name} photoFile={t.photoFile} />
                <div>
                  <p className="type-small font-semibold text-navy-700">{t.name}</p>
                  <p className="text-ink-muted" style={{ fontSize: '0.75rem' }}>{t.tagline}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 mt-6">
          <button
            type="button"
            onClick={() => scroll('prev')}
            disabled={active === 0}
            className="p-2 rounded-full border border-line text-ink-muted hover:border-sky-400 hover:text-sky-700
              disabled:opacity-30 transition-all cursor-pointer"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={16} aria-hidden />
          </button>
          <div className="flex gap-1.5" role="tablist" aria-label="Testimonial slides">
            {CAROUSEL_TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === active}
                aria-label={`Testimonial ${i + 1}`}
                onClick={() => {
                  const container = scrollRef.current;
                  if (!container) return;
                  const cardWidth = container.firstElementChild?.clientWidth ?? 320;
                  container.scrollTo({ left: i * (cardWidth + 16), behavior: 'smooth' });
                  setActive(i);
                }}
                className={cn(
                  'w-2 h-2 rounded-full transition-all cursor-pointer',
                  i === active ? 'bg-sky-700 w-5' : 'bg-line-strong'
                )}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => scroll('next')}
            disabled={active === COUNT - 1}
            className="p-2 rounded-full border border-line text-ink-muted hover:border-sky-400 hover:text-sky-700
              disabled:opacity-30 transition-all cursor-pointer"
            aria-label="Next testimonial"
          >
            <ChevronRight size={16} aria-hidden />
          </button>
        </div>

      </Container>
    </section>
  );
}
