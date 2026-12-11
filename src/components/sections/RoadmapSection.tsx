'use client';

import { useRef } from 'react';
import { m, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { Plane } from 'lucide-react';
import Container from '@/components/ui/Container';
import Kicker from '@/components/ui/Kicker';
import SectionHeading from '@/components/ui/SectionHeading';

const STEPS = [
  {
    num: 1,
    title: 'Check eligibility',
    desc: '10+2 with Physics and Maths, age 17+. Didn\'t take Maths or Physics? NIOS works.',
  },
  {
    num: 2,
    title: 'Clear your medicals',
    desc: 'Class 2, then Class 1, with DGCA-empanelled doctors. We guide you through both.',
  },
  {
    num: 3,
    title: 'Get your DGCA computer number',
    desc: 'Your ID for every DGCA exam. We help with the paperwork.',
  },
  {
    num: 4,
    title: 'Ground school at Future Wings',
    desc: 'Three months of concept-first classes, online or in Dehradun.',
  },
  {
    num: 5,
    title: 'Clear DGCA exams',
    desc: 'Subject by subject, aiming for a first-attempt pass.',
  },
  {
    num: 6,
    title: 'Fly 200 hours',
    desc: 'At a partner flying school in India or abroad.',
  },
  {
    num: 7,
    title: 'Get your CPL',
    desc: 'Skill test, RTR(A) and licence documentation, then you are a Commercial Pilot.',
  },
];

export default function RoadmapSection() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Plane moves 0% → 100% across the dashed path as user scrolls
  const planeX = useTransform(scrollYProgress, [0.1, 0.8], ['0%', '100%']);

  return (
    <section ref={sectionRef} className="py-16 md:py-24 bg-canvas overflow-hidden" aria-label="CPL roadmap">
      <Container>
        <div className="text-center mb-12">
          <Kicker>THE CPL ROADMAP</Kicker>
          <SectionHeading className="mt-3 mb-4 text-balance">
            From 12th to the cockpit, step by step.
          </SectionHeading>
          <p className="type-body text-ink-muted max-w-xl mx-auto text-pretty">
            We walk this path with you, and we tell you the truth at every step.
          </p>
        </div>

        {/* Desktop: horizontal flight path */}
        <div className="hidden lg:block">
          {/* Flight path line with plane */}
          <div ref={pathRef} className="relative mb-10 h-10 flex items-center">
            {/* Dashed line */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-sky-300" aria-hidden />
            {/* Animated plane */}
            {!prefersReduced ? (
              <m.div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2"
                style={{ left: planeX }}
                aria-hidden
              >
                <div className="w-8 h-8 rounded-full bg-sky-700 flex items-center justify-center shadow-[var(--shadow-blue)]">
                  <Plane size={16} className="text-white rotate-0" />
                </div>
              </m.div>
            ) : (
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" aria-hidden>
                <div className="w-8 h-8 rounded-full bg-sky-700 flex items-center justify-center shadow-[var(--shadow-blue)]">
                  <Plane size={16} className="text-white" />
                </div>
              </div>
            )}
          </div>

          {/* Step dots + content */}
          <div className="grid grid-cols-7 gap-4">
            {STEPS.map((step) => (
              <div key={step.num} className="flex flex-col items-center text-center gap-3">
                <div className="w-9 h-9 rounded-full bg-sky-100 border-2 border-sky-400 flex items-center justify-center shrink-0">
                  <span className="type-small font-bold text-sky-700">{step.num}</span>
                </div>
                <h3 className="type-small font-semibold text-navy-700 leading-tight text-balance">{step.title}</h3>
                <p className="text-ink-muted leading-snug" style={{ fontSize: '0.75rem' }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile: vertical timeline */}
        <ol className="lg:hidden space-y-6 relative before:absolute before:left-4 before:top-0 before:bottom-0 before:w-0.5 before:bg-sky-200">
          {STEPS.map((step) => (
            <li key={step.num} className="flex gap-5 pl-12 relative">
              <div className="absolute left-0 w-9 h-9 rounded-full bg-sky-100 border-2 border-sky-400 flex items-center justify-center shrink-0">
                <span className="type-small font-bold text-sky-700">{step.num}</span>
              </div>
              <div>
                <h3 className="type-small font-semibold text-navy-700 mb-1">{step.title}</h3>
                <p className="type-small text-ink-muted text-pretty">{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 text-center">
          <Link
            href="/how-to-become-a-pilot"
            className="type-small text-sky-700 font-medium hover:text-sky-800 transition-colors"
          >
            Read the full guide: How to become a pilot after 12th →
          </Link>
        </div>
      </Container>
    </section>
  );
}
