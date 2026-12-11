'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  m,
  LazyMotion,
  domAnimation,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
  type MotionValue,
} from 'framer-motion';
import { ArrowRight, ChevronDown, Phone } from 'lucide-react';
import Button from '@/components/ui/Button';
import { useEnquiry } from '@/components/enquiry/EnquiryProvider';
import { useLenis } from '@/components/motion/LenisProvider';
import { CONTACT, FOUNDER } from '@/data/site';
import { getCourse } from '@/data/courses';
import {
  HERO_FRAMES,
  HERO_FRAMES_MOBILE,
  HERO_VIDEO_DURATION,
  FLIGHT_CHAPTERS,
  CHAPTER_STILLS,
  type FlightChapter,
} from '@/data/heroFlight';
import { useFrameSequence } from './useFrameSequence';
import { cn } from '@/lib/cn';

const FADE = 0.035;
/** Video time (s) → normalised scroll progress (0–1). */
const toP = (t: number) => Math.max(0, Math.min(1, t / HERO_VIDEO_DURATION));
const LAST = FLIGHT_CHAPTERS.length - 1;

/** Scroll position (0–1) where each chapter starts to fade in. */
const CHAPTER_STARTS = FLIGHT_CHAPTERS.map((c, i) => (i === 0 ? 0 : toP(c.time[0]) - FADE));

export default function FlightHero() {
  const reduce = useReducedMotion();
  if (reduce) return <StaticHero />;
  return (
    <LazyMotion features={domAnimation}>
      <ScrollHero />
    </LazyMotion>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */

function ScrollHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(0);
  // null until we know the screen size, so we never start downloading the wrong frame set
  const [mobile, setMobile] = useState<boolean | null>(null);
  const lenis = useLenis();

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const set = () =>
      setMobile((prev) => {
        // Switching frame sets (window resized across 767px): show the poster
        // again until the first frame of the new set has been drawn.
        if (prev !== null && prev !== mq.matches) setReady(false);
        return mq.matches;
      });
    set();
    mq.addEventListener('change', set);
    return () => mq.removeEventListener('change', set);
  }, []);

  const frames = mobile ? HERO_FRAMES_MOBILE : HERO_FRAMES;
  const { canvasRef, setProgress } = useFrameSequence({
    enabled: mobile !== null,
    count: frames.count,
    url: frames.url,
    frameWidth: frames.width,
    frameHeight: frames.height,
    focusX: mobile ? 0.62 : 0.5,
    // When Lenis is active, the page scroll is already smoothed — don't double-filter.
    passthrough: lenis.active,
    onFirstFrame: () => setReady(true),
  });

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setProgress(p);
    let idx = 0;
    CHAPTER_STARTS.forEach((s, i) => {
      if (p >= s + FADE / 2) idx = i;
    });
    setActive((a) => (a === idx ? a : idx));
  });

  const cueOpacity = useTransform(scrollYProgress, [0, 0.04], [1, 0]);

  // Crossfade the desktop scrim as the CPL (centre-aligned) chapter comes in.
  const cplStart = toP(FLIGHT_CHAPTERS[1].time[0]) - FADE;
  const cplEnd = toP(FLIGHT_CHAPTERS[1].time[1]) + FADE;
  const leftScrimOpacity = useTransform(
    scrollYProgress,
    [cplStart, cplStart + FADE, cplEnd - FADE, cplEnd],
    [1, 0, 0, 1]
  );
  const centerScrimOpacity = useTransform(
    scrollYProgress,
    [cplStart, cplStart + FADE, cplEnd - FADE, cplEnd],
    [0, 1, 1, 0]
  );

  const scrollToY = (y: number) => {
    if (lenis.active) lenis.scrollTo(y);
    else window.scrollTo({ top: y, behavior: 'smooth' });
  };
  const scrollToProgress = (p: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    scrollToY(top + travel * p);
  };
  const chapterMid = (i: number) => {
    const [a, b] = FLIGHT_CHAPTERS[i].time;
    return i === 0 ? 0 : (toP(a) + toP(b)) / 2;
  };
  const skip = () => {
    const el = sectionRef.current;
    if (!el) return;
    scrollToY(el.getBoundingClientRect().top + window.scrollY + el.offsetHeight);
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Tour of Future Wings Aviation Academy courses"
      className="relative h-[420vh] bg-navy-950 md:h-[600vh]"
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* ── Visual ─────────────────────────────────────────────────────── */}
        <div className="absolute inset-x-0 top-0 h-[54svh] md:inset-0 md:h-full">
          {/* Poster = frame 1, in the HTML for a fast first paint. Hidden once the canvas has drawn. */}
          <picture>
            <source media="(max-width: 767px)" srcSet={HERO_FRAMES_MOBILE.url(1)} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={HERO_FRAMES.url(1)}
              alt=""
              aria-hidden
              fetchPriority="high"
              className={cn(
                'absolute inset-0 h-full w-full object-cover object-[62%_50%] transition-opacity duration-300 md:object-center',
                ready && 'opacity-0'
              )}
            />
          </picture>
          <canvas
            ref={canvasRef}
            aria-hidden
            className={cn('absolute inset-0 h-full w-full transition-opacity duration-300', ready ? 'opacity-100' : 'opacity-0')}
          />
          {/* Mobile-only bottom fade into the navy text panel. */}
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-24 md:hidden"
            style={{ background: 'linear-gradient(180deg, rgba(7,20,42,0) 0%, rgb(7,20,42) 100%)' }}
          />
          {/* Desktop scrim: subtle left fade for left-aligned chapters,
              crossfades to a centre vignette for the CPL chapter. */}
          <m.div
            aria-hidden
            className="absolute inset-0 hidden md:block"
            style={{ background: 'var(--grad-hero-left)', opacity: leftScrimOpacity }}
          />
          <m.div
            aria-hidden
            className="absolute inset-0 hidden md:block"
            style={{ background: 'var(--grad-hero-center)', opacity: centerScrimOpacity }}
          />
          {/* Desktop bottom vignette — helps text at the bottom of the frame on all chapters. */}
          <div
            aria-hidden
            className="absolute inset-0 hidden md:block"
            style={{ background: 'var(--grad-hero-bottom)' }}
          />
        </div>

        {/* ── Text ───────────────────────────────────────────────────────── */}
        <div className="absolute inset-x-0 bottom-0 h-[46svh] bg-[rgb(7,20,42)] md:inset-0 md:h-full md:bg-transparent">
          <div className="mx-auto flex h-full w-full max-w-6xl flex-col px-5 pb-6 pt-3 md:justify-center md:px-8 md:pb-0 md:pt-16">
            {/* mobile progress */}
            <div className="mb-3 flex items-center gap-3 md:hidden">
              <div className="flex flex-1 gap-1.5" aria-hidden>
                {FLIGHT_CHAPTERS.map((c, i) => (
                  <span key={c.id} className={cn('h-1 flex-1 rounded-full transition-colors', i <= active ? 'bg-sky-400' : 'bg-white/15')} />
                ))}
              </div>
              <button type="button" onClick={skip} className="text-xs font-semibold text-sky-300 underline-offset-2 hover:underline">
                Skip intro
              </button>
            </div>

            <div className="relative flex-1 md:flex-none">
              {FLIGHT_CHAPTERS.map((c, i) => (
                <ChapterBlock key={c.id} chapter={c} index={i} progress={scrollYProgress} />
              ))}
              {/* reserve height on desktop for the tallest chapter */}
              <div aria-hidden className="invisible hidden md:block md:max-w-xl">
                <ChapterContent chapter={FLIGHT_CHAPTERS[0]} index={0} headingAs="div" />
              </div>
            </div>
          </div>
        </div>

        {/* ── Desktop rail ───────────────────────────────────────────────── */}
        <nav aria-label="Tour chapters" className="absolute right-6 top-1/2 hidden -translate-y-1/2 md:block lg:right-10">
          <ol className="flex flex-col items-end gap-4">
            {FLIGHT_CHAPTERS.map((c, i) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => scrollToProgress(chapterMid(i))}
                  aria-current={active === i ? 'step' : undefined}
                  className="group flex items-center gap-3 focus-visible:outline-none"
                >
                  <span
                    className={cn(
                      'text-xs font-semibold tracking-wide transition-all duration-300 hero-text-shadow',
                      active === i ? 'text-white opacity-100' : 'text-white/60 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
                    )}
                  >
                    {c.label}
                  </span>
                  <span
                    className={cn(
                      'block rounded-full transition-all duration-300 group-focus-visible:ring-2 group-focus-visible:ring-sky-300',
                      active === i ? 'h-8 w-1.5 bg-sky-400' : 'h-2 w-1.5 bg-white/40 group-hover:bg-white/80'
                    )}
                  />
                </button>
              </li>
            ))}
          </ol>
        </nav>

        {/* ── Desktop scroll cue ───────────────────────────────────────── */}
        <m.div
          style={{ opacity: cueOpacity }}
          aria-hidden
          className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-white/90 md:flex hero-text-shadow"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em]">Scroll to board</span>
          <ChevronDown size={20} className="animate-bounce motion-reduce:animate-none" />
        </m.div>
        {/* Skip intro — bottom-left, out of the way of WhatsApp float */}
        <button
          type="button"
          onClick={skip}
          className="absolute bottom-7 left-6 hidden rounded-full border border-white/30 px-4 py-2 text-xs font-semibold text-white/95 backdrop-blur transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300 md:block lg:left-10 hero-text-shadow"
        >
          Skip intro ↓
        </button>
      </div>
    </section>
  );
}

/* ── One chapter, faded by scroll position ─────────────────────────────── */

function ChapterBlock({ chapter, index, progress }: { chapter: FlightChapter; index: number; progress: MotionValue<number> }) {
  const a = toP(chapter.time[0]);
  const b = toP(chapter.time[1]);
  const first = index === 0;
  const last = index === LAST;

  const input = first ? [0, b, b + FADE] : last ? [a - FADE, a, 1] : [a - FADE, a, b, b + FADE];
  const opacityOut = first ? [1, 1, 0] : last ? [0, 1, 1] : [0, 1, 1, 0];
  const yOut = first ? [0, 0, -24] : last ? [24, 0, 0] : [24, 0, 0, -24];

  const opacity = useTransform(progress, input, opacityOut);
  const y = useTransform(progress, input, yOut);
  const pointerEvents = useTransform(opacity, (v) => (v > 0.5 ? 'auto' : 'none'));
  const visibility = useTransform(opacity, (v) => (v < 0.01 ? 'hidden' : 'visible'));

  const centered = chapter.align === 'center';

  return (
    <m.div
      style={{ opacity, y, pointerEvents, visibility }}
      className={cn(
        'absolute inset-x-0 top-0 md:bottom-0 md:flex md:items-center',
        centered ? 'md:justify-center' : 'md:justify-start'
      )}
      // first chapter must be visible in the server HTML
      initial={false}
    >
      <ChapterContent chapter={chapter} index={index} />
    </m.div>
  );
}

function ChapterContent({ chapter, index, headingAs }: { chapter: FlightChapter; index: number; headingAs?: 'div' }) {
  const { open } = useEnquiry();
  const course = chapter.courseId ? getCourse(chapter.courseId) : null;
  const first = index === 0;
  const last = index === LAST;
  const Heading = headingAs ?? (first ? 'h1' : 'h2');
  const centered = chapter.align === 'center';

  return (
    <div
      className={cn(
        'w-full',
        centered ? 'md:mx-auto md:max-w-[520px] md:text-center' : 'md:max-w-xl'
      )}
    >
      <p className="type-kicker mb-2 text-white md:mb-3 hero-text-shadow">{chapter.kicker}</p>
      <Heading
        className={cn(
          'font-display font-bold text-white text-balance hero-text-shadow',
          first ? 'text-[1.75rem] leading-[1.12] md:text-[3.4rem] md:leading-[1.05]' : 'text-[1.6rem] leading-tight md:text-[3rem] md:leading-[1.08]',
          centered && 'md:text-[2.75rem] md:leading-[1.08]'
        )}
      >
        {chapter.title}
      </Heading>
      <p
        className={cn(
          'mt-3 max-w-lg text-[0.95rem] leading-relaxed text-white text-pretty md:mt-5 md:text-lg hero-text-shadow',
          centered && 'md:mx-auto md:text-[1rem] md:leading-relaxed'
        )}
      >
        {chapter.text}
      </p>

      {course && (
        <div
          className={cn(
            'mt-3 flex flex-wrap items-center gap-2 md:mt-5',
            centered && 'md:justify-center'
          )}
        >
          {[course.durationLabel, course.modeLabel].filter(Boolean).map((t) => (
            <span key={t} className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[0.7rem] font-medium tracking-wide text-white backdrop-blur">
              {t}
            </span>
          ))}
          <Link
            href={course.slug}
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300 hero-text-shadow"
          >
            {chapter.linkLabel}
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>
      )}

      {first && (
        <>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row md:mt-8">
            <Button size="lg" onClick={() => open()}>
              Book Free Counselling
            </Button>
            {/* Second CTA only appears at md+ (overlay hero layout) — below md the
                fixed-height mobile text panel can clip a second stacked button. */}
            <div className="hidden md:inline-flex">
              <Button
                variant="outline"
                size="lg"
                href={CONTACT.phone1Tel}
                className="border-white text-white hover:border-white hover:bg-white/10"
              >
                <Phone size={18} aria-hidden />
                Call {CONTACT.phone1}
              </Button>
            </div>
          </div>
          <div className="mt-5 hidden items-center gap-3 md:flex">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={FOUNDER.image.avatar}
              alt={FOUNDER.displayName}
              width={36}
              height={36}
              className="h-9 w-9 shrink-0 rounded-full bg-sky-100 object-cover object-top ring-2 ring-white/40"
            />
            <p className="type-small text-white hero-text-shadow">800+ aspirants mentored · DGCA-aligned syllabus · Online or in Dehradun</p>
          </div>
        </>
      )}

      {last && (
        <div className="mt-5 md:mt-8">
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button size="lg" onClick={() => open()}>
              Book Free Counselling
            </Button>
            {/* Second CTA only appears at md+ — see Welcome chapter note above. */}
            <div className="hidden md:inline-flex">
              <Button
                variant="outline"
                size="lg"
                href="/courses"
                className="border-white text-white hover:border-white hover:bg-white/10"
              >
                Compare all courses
              </Button>
            </div>
          </div>
          <p className="mt-4 text-sm text-white hero-text-shadow">
            Aiming for the Air Force?{' '}
            <Link href="/cpss" className="font-semibold text-sky-300 underline-offset-2 hover:underline">
              See CPSS coaching
            </Link>
          </p>
        </div>
      )}
    </div>
  );
}

/* ── Reduced-motion version: no pinning, no scrubbing ─────────────────── */

function StaticHero() {
  const [welcome, ...courses] = FLIGHT_CHAPTERS;
  return (
    <section aria-label="Future Wings Aviation Academy" className="bg-[rgb(7,20,42)]">
      <div className="relative isolate">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={HERO_FRAMES.url(1)} alt="" aria-hidden className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10" style={{ background: 'var(--grad-photo)' }} />
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-28 md:px-8 md:pb-24 md:pt-36">
          <div className="max-w-xl">
            <ChapterContent chapter={welcome} index={0} />
          </div>
        </div>
      </div>
      <div className="mx-auto grid max-w-6xl gap-4 px-5 py-12 md:grid-cols-3 md:px-8">
        {courses.map((c) => {
          const course = c.courseId ? getCourse(c.courseId) : null;
          return (
            <Link
              key={c.id}
              href={course?.slug ?? '/courses'}
              className="group overflow-hidden rounded-[var(--radius-xl)] border border-white/10 bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={HERO_FRAMES.url(CHAPTER_STILLS[c.id])} alt={c.title} className="aspect-video w-full object-cover" loading="lazy" />
              <div className="p-5">
                <p className="type-kicker text-sky-300">{c.kicker}</p>
                <h2 className="mt-1 font-display text-xl font-semibold text-white">{c.title}</h2>
                <p className="mt-2 text-sm text-navy-100">{c.text}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
