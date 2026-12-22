import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Plane, Shield, Headphones, Briefcase, PlaneTakeoff, Brain, type LucideIcon } from 'lucide-react';
import Container from '@/components/ui/Container';
import PageHero from '@/components/page/PageHero';
import SectionHeader from '@/components/page/SectionHeader';
import Reveal from '@/components/page/Reveal';
import EnquiryButton from '@/components/enquiry/EnquiryButton';
import CTABand from '@/components/layout/CTABand';
import BrochureDownload from '@/components/sections/BrochureDownload';
import { PUBLISHED_COURSES, type CourseId } from '@/data/courses';
import { BROCHURES } from '@/data/site';
import { abs } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Aviation Courses in Dehradun | Compare and Choose',
  description:
    'Compare Commercial Pilot Licence (CPL), Computerised Pilot Selection System (CPSS), Cabin Crew, Ground Staff, ADAPT and Cadet pilot courses at Future Wings, Dehradun. Duration, eligibility and fees side by side.',
  alternates: { canonical: abs('/courses') },
};

const ICONS: Record<CourseId, LucideIcon> = {
  cpl: Plane,
  a320: PlaneTakeoff,
  cpss: Shield,
  'cabin-crew': Headphones,
  'ground-staff': Briefcase,
  adapt: Brain,
  cadet: PlaneTakeoff,
};

const COMPARE: Record<CourseId, { bestFor: string; duration: string; age: string; education: string; mode: string; fee: string }> = {
  cpl: {
    bestFor: 'Becoming an airline pilot',
    duration: '~3 months ground school + flying',
    age: '17+',
    education: '10+2 with Physics & Maths',
    mode: 'Online & offline',
    fee: 'Ground school from ₹1.5 lakh',
  },
  a320: {
    bestFor: 'An international airline career',
    duration: '24-month cadet training',
    age: 'Cadet 18–29 · Direct entry under 50',
    education: '10+2 (cadet) · CPL / ATPL (direct entry)',
    mode: 'Selection-based',
    fee: 'On counselling call',
  },
  cpss: {
    bestFor: 'Air Force, Army, Navy pilot selection',
    duration: 'Batch-based',
    age: 'As per defence entry rules',
    education: 'As per defence entry rules',
    mode: 'Dehradun',
    fee: 'On counselling call',
  },
  'cabin-crew': {
    bestFor: 'Flying as a flight attendant',
    duration: '5–6 months',
    age: '18–27',
    education: '10+2',
    mode: 'Dehradun',
    fee: 'On counselling call',
  },
  'ground-staff': {
    bestFor: 'Working at an airport',
    duration: '4–5 months',
    age: '18–27',
    education: '10+2 or graduate',
    mode: 'Dehradun',
    fee: 'On counselling call',
  },
  adapt: {
    bestFor: 'Clearing airline aptitude selection',
    duration: 'On counselling call',
    age: 'No age limit',
    education: '10+2 (cadet) · CPL (direct entry)',
    mode: 'On counselling call',
    fee: 'On counselling call',
  },
  cadet: {
    bestFor: 'Choosing and preparing for a cadet programme',
    duration: 'On counselling call',
    age: 'Varies by airline',
    education: '10+2 with Physics & Maths',
    mode: 'On counselling call',
    fee: 'On counselling call',
  },
};

const ROWS: { key: keyof (typeof COMPARE)['cpl']; label: string }[] = [
  { key: 'bestFor', label: 'Best for' },
  { key: 'duration', label: 'Duration' },
  { key: 'age', label: 'Age' },
  { key: 'education', label: 'Education' },
  { key: 'mode', label: 'Mode' },
  { key: 'fee', label: 'Fee' },
];

const HELPERS: { text: string; href: string; label: string }[] = [
  { text: 'I have Physics and Maths in 12th and want to fly for an airline.', href: '/courses/commercial-pilot', label: 'Commercial Pilot (CPL)' },
  { text: "I'm preparing for NDA, AFCAT or CDS and want the flying branch.", href: '/cpss', label: 'CPSS Coaching' },
  { text: 'I love meeting people and want a job in aviation within a year.', href: '/courses/cabin-crew', label: 'Cabin Crew or Ground Staff' },
];

export default function CoursesPage() {
  const courses = PUBLISHED_COURSES;
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Courses', href: '/courses' }]}
        kicker="CAREER TRACKS"
        title="Aviation courses in Dehradun"
        intro="Career paths into aviation, one academy. Compare them below or book a free call and we'll help you choose."
        actions={<EnquiryButton>Help me choose</EnquiryButton>}
      />

      {/* Course cards */}
      <section className="py-16 md:py-20">
        <Container>
          <ul className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
            {courses.map((c, i) => {
              const Icon = ICONS[c.id];
              const cmp = COMPARE[c.id];
              return (
                <Reveal as="li" key={c.id} delay={i * 0.06}>
                  <Link
                    href={c.slug}
                    className="group flex h-full flex-col rounded-[var(--radius-xl)] border border-line bg-canvas p-6 transition-all duration-200 hover:-translate-y-1 hover:border-sky-300 hover:shadow-[var(--shadow-lg)]"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-100">
                      <Icon size={22} className="text-sky-700" aria-hidden />
                    </span>
                    <p className="type-kicker mt-5 text-sky-700">{cmp.duration}</p>
                    <h2 className="type-h4 mt-1 text-navy-700">{c.shortTitle}</h2>
                    <p className="type-small mt-2 flex-1 text-ink-muted text-pretty">{c.audience}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 type-small font-semibold text-sky-700">
                      View course
                      <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* Comparison */}
      <section className="bg-cloud py-16 md:py-24" aria-labelledby="compare-heading">
        <Container>
          <SectionHeader id="compare-heading" kicker="SIDE BY SIDE" title="Compare the courses" />

          {/* Desktop table */}
          <div className="hidden overflow-hidden rounded-[var(--radius-xl)] border border-line bg-canvas shadow-[var(--shadow-sm)] lg:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-navy-700 text-white">
                  <th scope="col" className="w-40 px-6 py-5 type-kicker font-medium text-navy-200">
                    <span className="sr-only">Detail</span>
                  </th>
                  {courses.map((c) => (
                    <th key={c.id} scope="col" className="px-6 py-5 font-display text-base font-semibold">
                      {c.shortTitle}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row, i) => (
                  <tr key={row.key} className={i % 2 ? 'bg-cloud' : ''}>
                    <th scope="row" className="px-6 py-4 type-kicker font-medium text-ink-muted">
                      {row.label}
                    </th>
                    {courses.map((c) => (
                      <td key={c.id} className="px-6 py-4 type-small text-ink">
                        {COMPARE[c.id][row.key]}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="border-t border-line">
                  <td />
                  {courses.map((c) => (
                    <td key={c.id} className="px-6 py-5">
                      <Link href={c.slug} className="type-small font-semibold text-sky-700 hover:text-sky-800">
                        View course →
                      </Link>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Mobile / tablet stacked cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:hidden">
            {courses.map((c) => (
              <div key={c.id} className="overflow-hidden rounded-[var(--radius-xl)] border border-line bg-canvas">
                <p className="bg-navy-700 px-5 py-4 font-display font-semibold text-white">{c.shortTitle}</p>
                <dl className="divide-y divide-line">
                  {ROWS.map((row) => (
                    <div key={row.key} className="grid grid-cols-[96px_1fr] gap-3 px-5 py-3">
                      <dt className="type-kicker pt-0.5 text-ink-muted">{row.label}</dt>
                      <dd className="type-small text-ink">{COMPARE[c.id][row.key]}</dd>
                    </div>
                  ))}
                </dl>
                <div className="border-t border-line px-5 py-4">
                  <Link href={c.slug} className="type-small font-semibold text-sky-700">
                    View course →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Helper */}
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeader align="center" kicker="QUICK GUIDE" title="Not sure which one fits?" />
          <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
            {HELPERS.map((h) => (
              <li key={h.href}>
                <Link
                  href={h.href}
                  className="group flex h-full flex-col rounded-[var(--radius-xl)] border border-line bg-canvas p-6 transition-all hover:border-sky-300 hover:shadow-[var(--shadow-md)]"
                >
                  <p className="type-body flex-1 text-ink text-pretty">&ldquo;{h.text}&rdquo;</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 type-small font-semibold text-sky-700">
                    {h.label}
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Brochures */}
      <section className="bg-cloud py-16 md:py-24">
        <Container>
          <BrochureDownload brochures={BROCHURES} />
        </Container>
      </section>

      <CTABand />
    </>
  );
}
