'use client';

import { useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import { Plane, PlaneTakeoff, Shield, Headphones, Briefcase, ChevronLeft, ChevronRight, CheckCircle, Compass } from 'lucide-react';
import Container from '@/components/ui/Container';
import Kicker from '@/components/ui/Kicker';
import SectionHeading from '@/components/ui/SectionHeading';
import { COURSES, PUBLISHED_COURSES } from '@/data/courses';
import { cn } from '@/lib/cn';

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string; 'aria-hidden'?: boolean }>> = {
  Plane,
  PlaneTakeoff,
  Shield,
  Headphones,
  Briefcase,
};

const ALL_COURSE_CARDS = [
  {
    id: 'cpl',
    featured: true,
    meta: '3 MONTHS GROUND SCHOOL · ONLINE & OFFLINE',
    desc: 'Clear your DGCA exams with strong concepts, then fly 200 hours at a partner flying school in India or abroad.',
    bullets: ['10+2 with Physics & Maths', '6 DGCA subjects + RTR(A)', 'Ground school from ₹1.5 lakh'],
    link: '/courses/commercial-pilot',
    linkLabel: 'View CPL programme',
  },
  {
    id: 'a320',
    featured: false,
    meta: '24-MONTH CADET TRACK · AGE 18–29',
    desc: 'An international route to an Airbus A320 flight deck, for beginners and licensed pilots.',
    bullets: [],
    link: '/courses/a320-cadet-pilot',
    linkLabel: 'See the pathway',
  },
  {
    id: 'cpss',
    featured: false,
    meta: 'ONE ATTEMPT · MACHINE PRACTICE',
    desc: 'Prepare for the Air Force, Army and Navy pilot selection test with Capt/Wg. Cdr (Retd.) Rohit Kadyan.',
    bullets: [],
    link: '/cpss',
    linkLabel: 'Prepare for CPSS',
  },
  {
    id: 'cabin-crew',
    featured: false,
    meta: '5–6 MONTHS · AGE 18–27',
    desc: 'Grooming, service, safety and airline interview practice until you are confident.',
    bullets: [],
    link: '/courses/cabin-crew',
    linkLabel: 'Explore cabin crew',
  },
  {
    id: 'ground-staff',
    featured: false,
    meta: '4–5 MONTHS · AGE 18–27',
    desc: 'Check-in, boarding, baggage and passenger handling. Training built around real airport roles.',
    bullets: [],
    link: '/courses/ground-staff',
    linkLabel: 'Explore ground staff',
  },
];

const COURSE_CARDS = ALL_COURSE_CARDS.filter((card) => PUBLISHED_COURSES.some((c) => c.id === card.id));
const NUMBER_WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'];
const REGULAR_COUNT = COURSE_CARDS.filter((c) => !c.featured).length;

function CompareCard({ className }: { className?: string }) {
  return (
    <Link
      href="/courses"
      className={cn(
        'group flex flex-col justify-between rounded-[var(--radius-xl)] border border-dashed border-sky-300 bg-sky-50 p-6 transition-all duration-200 hover:border-sky-400 hover:bg-sky-100',
        className
      )}
    >
      <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-canvas">
        <Compass size={18} className="text-sky-700" aria-hidden />
      </span>
      <span>
        <span className="type-h4 block text-navy-700">Not sure which one fits?</span>
        <span className="type-small mt-2 block text-ink-muted">
          Compare duration, eligibility and fees side by side, or ask our counsellor.
        </span>
        <span className="type-small mt-4 block font-semibold text-sky-700">Compare all courses →</span>
      </span>
    </Link>
  );
}

export default function CoursesSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const scroll = useCallback((dir: 'prev' | 'next') => {
    const container = scrollRef.current;
    if (!container) return;
    const cardWidth = container.firstElementChild?.clientWidth ?? 300;
    const newSlide = dir === 'next'
      ? Math.min(activeSlide + 1, COURSE_CARDS.length - 1)
      : Math.max(activeSlide - 1, 0);
    container.scrollTo({ left: newSlide * (cardWidth + 12), behavior: 'smooth' });
    setActiveSlide(newSlide);
  }, [activeSlide]);

  return (
    <section className="py-16 md:py-24 bg-cloud" aria-label="Courses">
      <Container>
        <div className="text-center mb-12">
          <Kicker>CAREER TRACKS</Kicker>
          <SectionHeading className="mt-3 mb-4 text-balance">{NUMBER_WORDS[COURSE_CARDS.length] ?? COURSE_CARDS.length} ways into aviation. One academy.</SectionHeading>
          <p className="type-body text-ink-muted max-w-2xl mx-auto text-pretty">
            Pick the path that fits your goal. Every course comes with counselling, mentorship and interview preparation.
          </p>
        </div>

        {/* Desktop layout */}
        <div className="hidden md:grid md:grid-cols-3 gap-6">
          {/* Featured CPL card — spans 2 rows */}
          {COURSE_CARDS.filter(c => c.featured).map((card) => {
            const course = COURSES.find(c => c.id === card.id)!;
            const Icon = ICON_MAP[course.iconName] ?? Plane;
            return (
              <div
                key={card.id}
                className="row-span-2 rounded-[var(--radius-xl)] p-8 flex flex-col"
                style={{ background: 'var(--grad-altitude)' }}
              >
                <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center mb-6">
                  <Icon size={24} className="text-sky-300" aria-hidden />
                </div>
                <Kicker variant="light" className="mb-3">{card.meta}</Kicker>
                <h3 className="type-h3 text-white mb-3">{course.shortTitle}</h3>
                <p className="type-body text-navy-200 mb-6 text-pretty flex-1">{card.desc}</p>
                {card.bullets.length > 0 && (
                  <ul className="space-y-2 mb-6">
                    {card.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2 type-small text-navy-100">
                        <CheckCircle size={14} className="text-sky-300 shrink-0" aria-hidden />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
                <Link
                  href={card.link}
                  className="mt-auto type-small font-semibold text-sky-300 hover:text-white transition-colors"
                >
                  {card.linkLabel} →
                </Link>
              </div>
            );
          })}

          {/* Regular cards — 2×2 grid in remaining columns */}
          {COURSE_CARDS.filter(c => !c.featured).map((card) => {
            const course = COURSES.find(c => c.id === card.id)!;
            const Icon = ICON_MAP[course.iconName] ?? Plane;
            return (
              <div
                key={card.id}
                className="bg-canvas rounded-[var(--radius-xl)] p-6 flex flex-col border border-line
                  hover:border-sky-300 hover:shadow-[var(--shadow-md)] transition-all duration-200"
              >
                <div className="w-11 h-11 rounded-full bg-sky-100 flex items-center justify-center mb-4">
                  <Icon size={18} className="text-sky-700" aria-hidden />
                </div>
                <Kicker className="mb-2">{card.meta}</Kicker>
                <h3 className="type-h4 text-navy-700 mb-2">{course.shortTitle}</h3>
                <p className="type-small text-ink-muted flex-1 text-pretty">{card.desc}</p>
                <Link
                  href={card.link}
                  className="mt-4 type-small font-semibold text-sky-700 hover:text-sky-800 transition-colors"
                >
                  {card.linkLabel} →
                </Link>
              </div>
            );
          })}
          {REGULAR_COUNT % 2 === 1 && <CompareCard />}
        </div>

        {/* Mobile carousel */}
        <div className="md:hidden">
          <div
            ref={scrollRef}
            className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-4 -mx-5 px-5 scrollbar-none"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            onScroll={(e) => {
              const container = e.currentTarget;
              const cardWidth = container.firstElementChild?.clientWidth ?? 300;
              setActiveSlide(Math.round(container.scrollLeft / (cardWidth + 12)));
            }}
          >
            {COURSE_CARDS.map((card) => {
              const course = COURSES.find(c => c.id === card.id)!;
              const Icon = ICON_MAP[course.iconName] ?? Plane;
              return (
                <div
                  key={card.id}
                  className={cn(
                    'shrink-0 w-[85vw] snap-start rounded-[var(--radius-xl)] p-6 flex flex-col',
                    card.featured
                      ? 'text-white'
                      : 'bg-canvas border border-line'
                  )}
                  style={card.featured ? { background: 'var(--grad-altitude)' } : {}}
                >
                  <div className={cn('w-11 h-11 rounded-full flex items-center justify-center mb-4',
                    card.featured ? 'bg-white/10' : 'bg-sky-100')}>
                    <Icon size={18} className={card.featured ? 'text-sky-300' : 'text-sky-700'} aria-hidden />
                  </div>
                  <Kicker variant={card.featured ? 'light' : 'dark'} className="mb-2">{card.meta}</Kicker>
                  <h3 className={cn('type-h4 mb-2', card.featured ? 'text-white' : 'text-navy-700')}>
                    {course.shortTitle}
                  </h3>
                  <p className={cn('type-small flex-1 text-pretty', card.featured ? 'text-navy-200' : 'text-ink-muted')}>
                    {card.desc}
                  </p>
                  <Link
                    href={card.link}
                    className={cn('mt-4 type-small font-semibold transition-colors',
                      card.featured ? 'text-sky-300 hover:text-white' : 'text-sky-700 hover:text-sky-800'
                    )}
                  >
                    {card.linkLabel} →
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Carousel controls */}
          <div className="flex items-center justify-center gap-4 mt-4">
            <button
              type="button"
              onClick={() => scroll('prev')}
              disabled={activeSlide === 0}
              className="p-2 rounded-full border border-line text-ink-muted hover:border-sky-400 hover:text-sky-700
                disabled:opacity-30 transition-all cursor-pointer"
              aria-label="Previous course"
            >
              <ChevronLeft size={16} aria-hidden />
            </button>
            <div className="flex gap-1.5" role="tablist" aria-label="Course slides">
              {COURSE_CARDS.map((_, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={i === activeSlide}
                  aria-label={`Course ${i + 1}`}
                  onClick={() => {
                    const container = scrollRef.current;
                    if (!container) return;
                    const cardWidth = container.firstElementChild?.clientWidth ?? 300;
                    container.scrollTo({ left: i * (cardWidth + 12), behavior: 'smooth' });
                    setActiveSlide(i);
                  }}
                  className={cn(
                    'w-2 h-2 rounded-full transition-all cursor-pointer',
                    i === activeSlide ? 'bg-sky-700 w-5' : 'bg-line-strong'
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => scroll('next')}
              disabled={activeSlide === COURSE_CARDS.length - 1}
              className="p-2 rounded-full border border-line text-ink-muted hover:border-sky-400 hover:text-sky-700
                disabled:opacity-30 transition-all cursor-pointer"
              aria-label="Next course"
            >
              <ChevronRight size={16} aria-hidden />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
