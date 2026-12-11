import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock, PenLine, ArrowRight, BookOpen } from 'lucide-react';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import PageHero from '@/components/page/PageHero';
import Callout from '@/components/page/Callout';
import CheckList from '@/components/page/CheckList';
import JsonLd from '@/components/page/JsonLd';
import TocNav, { type TocItem } from '@/components/page/TocNav';
import EnquiryButton from '@/components/enquiry/EnquiryButton';
import CTABand from '@/components/layout/CTABand';
import { BLOG_POSTS } from '@/data/blog';
import PostCover from '@/components/blog/PostCover';
import { abs, SITE_URL } from '@/lib/schema';

const UPDATED = 'November 2026';
const HOURS_CHECKED = 'November 2026'; // ⚠️ re-verify against current DGCA rules before launch

export const metadata: Metadata = {
  title: 'How to Become a Commercial Pilot in India After 12th (2026 Guide)',
  description:
    'Eligibility, Class 1 and Class 2 medicals, Directorate General of Civil Aviation (DGCA) exams, 200 flying hours and your Commercial Pilot Licence (CPL): a clear 10-step guide to becoming a commercial pilot in India after 12th.',
  alternates: { canonical: abs('/how-to-become-a-pilot') },
  openGraph: { type: 'article', images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Future Wings Aviation Academy, Dehradun' }] },
};

const STEPS: (TocItem & { summary: string })[] = [
  { id: 'eligibility', label: 'Check your eligibility', summary: 'Age 17+, 10+2 with Physics and Maths, good English.' },
  { id: 'medicals', label: 'Clear your medicals', summary: 'Class 2 first, then Class 1 before flying.' },
  { id: 'computer-number', label: 'Get your DGCA computer number', summary: 'Your identity for every DGCA exam and licence application.' },
  { id: 'ground-school', label: 'Join a good CPL ground school', summary: 'Prepare for the DGCA theory exams with the right teachers.' },
  { id: 'dgca-exams', label: 'Clear the DGCA theory exams', summary: 'Navigation, Meteorology, Regulations, Technical General and Specific.' },
  { id: 'flying-school', label: 'Choose your flying school', summary: 'Check training quality, fleet, instructors, weather and full cost.' },
  { id: 'flying-hours', label: 'Complete 200 hours of flying', summary: 'Including 100 hours PIC, cross-country, instrument and night flying.' },
  { id: 'rtr', label: 'Get licensed to talk on the radio', summary: 'Pass the RTR(A) exam, now conducted by the DGCA.' },
  { id: 'skill-tests', label: 'Clear skill tests and apply for your CPL', summary: 'Fly with an examiner, then apply to the DGCA.' },
  { id: 'airline-career', label: 'Start your airline career', summary: 'Cadet and First Officer openings, tests, interviews and a type rating.' },
];

const TOC: TocItem[] = [...STEPS.map(({ id, label }) => ({ id, label })), { id: 'tips', label: 'Tips for the journey' }];

const HOURS = [
  { hours: '100', req: 'As pilot-in-command (PIC)' },
  { hours: '20', req: 'Cross-country flying as PIC, including a 300 nautical mile flight with full-stop landings at two different airports' },
  { hours: '10', req: 'Instrument flying (part of this can be on a simulator)' },
  { hours: '5', req: 'Night flying as PIC, with at least 10 night take-offs and landings' },
];

const HOWTO_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to become a commercial pilot in India after 12th',
  description: 'The 10 steps from Class 12 to a Commercial Pilot Licence (CPL) and an airline career in India.',
  totalTime: 'P2Y',
  publisher: { '@id': `${SITE_URL}/#organization` },
  step: STEPS.map((s, i) => ({
    '@type': 'HowToStep',
    position: i + 1,
    name: s.label,
    text: s.summary,
    url: abs(`/how-to-become-a-pilot#${s.id}`),
  })),
};

function StepHeading({ n, id, children }: { n: number; id: string; children: React.ReactNode }) {
  return (
    <div id={id} className="flex items-center gap-4 pt-2">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-700 font-mono text-sm font-medium text-white">
        {String(n).padStart(2, '0')}
      </span>
      <h2 className="!mt-0 type-h3 text-navy-700 text-balance">{children}</h2>
    </div>
  );
}

function DefRow({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 border-b border-line py-4 last:border-0 sm:grid-cols-[140px_1fr] sm:gap-6">
      <dt className="font-semibold text-navy-700">{term}</dt>
      <dd className="text-ink-muted">{children}</dd>
    </div>
  );
}

export default function HowToBecomePilotPage() {
  return (
    <>
      <JsonLd data={HOWTO_SCHEMA} />
      <PageHero
        crumbs={[{ name: 'How to Become a Pilot', href: '/how-to-become-a-pilot' }]}
        kicker={`YOUR COMPLETE GUIDE · UPDATED ${UPDATED.toUpperCase()}`}
        title="How to become a commercial pilot in India after 12th"
        intro="To become a commercial pilot in India you need to be at least 17 years old, have passed Class 12 with Physics and Mathematics, hold a valid DGCA medical certificate, and be proficient in English. This guide walks you through every step in detail, from eligibility and medicals to flying training and your first airline job."
        footnote={
          <div className="flex flex-wrap gap-x-6 gap-y-2 type-small text-ink-muted">
            <span className="inline-flex items-center gap-2">
              <Clock size={16} className="text-sky-700" aria-hidden /> 8 minute read
            </span>
            <span className="inline-flex items-center gap-2">
              <PenLine size={16} className="text-sky-700" aria-hidden /> Written by the Future Wings team, led by Capt/Wg. Cdr (Retd.) Rohit Kadyan
            </span>
          </div>
        }
        aside={
          <ol className="hidden rounded-[var(--radius-xl)] border border-line bg-canvas/90 p-6 shadow-[var(--shadow-lg)] backdrop-blur lg:block">
            <p className="type-kicker mb-4 text-sky-700">THE 10 STEPS AT A GLANCE</p>
            {STEPS.map((s, i) => (
              <li key={s.id} className="flex items-center gap-3 border-b border-dashed border-line py-2 last:border-0">
                <span className="font-mono text-xs text-sky-700">{String(i + 1).padStart(2, '0')}</span>
                <a href={`#${s.id}`} className="text-sm font-medium text-navy-700 hover:text-sky-700">
                  {s.label}
                </a>
              </li>
            ))}
          </ol>
        }
      />

      <section className="py-12 md:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
            <aside>
              <TocNav items={TOC} />
            </aside>

            <article className="prose-fw max-w-[72ch] min-w-0 space-y-14 [&>section>*+*]:mt-5">
              <section>
                <StepHeading n={1} id="eligibility">Check your eligibility</StepHeading>
                <dl className="rounded-[var(--radius-lg)] border border-line bg-canvas px-5 sm:px-6">
                  <DefRow term="Age">You can start pilot training at 17. Your Commercial Pilot Licence (CPL) is issued from 18.</DefRow>
                  <DefRow term="Education">
                    You need 10+2 with Physics and Mathematics. If you studied another stream, you can clear Physics and
                    Maths through the National Institute of Open Schooling (NIOS).
                  </DefRow>
                  <DefRow term="Marks">Aim for at least 50%. Many airlines prefer 60% or more when they hire.</DefRow>
                  <DefRow term="English">English is the language of aviation worldwide, used by every pilot and air traffic controller.</DefRow>
                </dl>
              </section>

              <section>
                <StepHeading n={2} id="medicals">Clear your medicals</StepHeading>
                <p>
                  Pilots must prove they&apos;re fit to fly, just as aircraft go through checks before every flight.
                  You&apos;ll need two medical certificates.
                </p>
                <div className="not-prose grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[var(--radius-lg)] border border-line bg-canvas p-5">
                    <p className="type-kicker text-sky-700">FIRST</p>
                    <p className="mt-1 font-display text-lg font-semibold text-navy-700">Class 2 medical</p>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-muted">
                      Your entry-level fitness check, done by a DGCA-empanelled doctor. It&apos;s the cheapest way to
                      confirm you&apos;re fit before you spend on training.
                    </p>
                  </div>
                  <div className="rounded-[var(--radius-lg)] border border-line bg-canvas p-5">
                    <p className="type-kicker text-sky-700">BEFORE FLYING</p>
                    <p className="mt-1 font-display text-lg font-semibold text-navy-700">Class 1 medical</p>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-muted">
                      A detailed examination done at select centres in India. It&apos;s mandatory for your CPL, so
                      complete it before you start flying training.
                    </p>
                  </div>
                </div>
                <Callout variant="eligibility" title="Tip">
                  Get your Class 2 done before you pay for anything else.{' '}
                  <Link href="/blog/class-1-vs-class-2-medical" className="font-semibold text-sky-700 underline underline-offset-2">
                    Class 1 vs Class 2, explained
                  </Link>
                </Callout>
              </section>

              <section>
                <StepHeading n={3} id="computer-number">Get your DGCA computer number</StepHeading>
                <p>
                  The Directorate General of Civil Aviation (DGCA) computer number is your identity for every DGCA exam and licence application. You apply for
                  it online with your educational and identity documents. We help every student with this paperwork.
                </p>
              </section>

              <section>
                <StepHeading n={4} id="ground-school">Join a good CPL ground school</StepHeading>
                <p>
                  Ground school prepares you for the DGCA theory exams. Shortlist institutes carefully: talk to current
                  students, check who teaches, and ask about pass rates.
                </p>
                <Callout variant="warning" title="Important">
                  No CPL ground school in India is officially &ldquo;DGCA approved&rdquo; or &ldquo;government
                  approved&rdquo;. If an institute claims this, treat it as a warning sign.{' '}
                  <Link href="/blog/is-cpl-ground-school-dgca-approved" className="font-semibold underline underline-offset-2">
                    What to check instead
                  </Link>
                </Callout>
              </section>

              <section>
                <StepHeading n={5} id="dgca-exams">Clear the DGCA theory exams</StepHeading>
                <p>You&apos;ll need to pass these subjects:</p>
                <ul className="not-prose flex flex-wrap gap-2">
                  {['Air Navigation', 'Aviation Meteorology', 'Air Regulations', 'Technical General', 'Technical Specific'].map((s) => (
                    <li key={s} className="rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-medium text-navy-700">
                      {s}
                    </li>
                  ))}
                </ul>
                <p>
                  Technical General covers aircraft, systems and engines; Technical Specific covers your aircraft type.
                  The exams are multiple-choice and are held several times a year. Study to understand, not just to
                  score. In aviation, knowing why an answer is right matters more than guessing it.
                </p>
              </section>

              <section>
                <StepHeading n={6} id="flying-school">Choose your flying school</StepHeading>
                <p>Pick a flying school as carefully as you&apos;d pick a college. Check:</p>
                <div className="not-prose">
                  <CheckList
                    items={[
                      <><strong className="text-navy-700">Training quality:</strong> speak to current students, not only the admissions team.</>,
                      <><strong className="text-navy-700">Fleet:</strong> enough well-maintained aircraft for regular flying.</>,
                      <><strong className="text-navy-700">Instructor ratio:</strong> fewer students per instructor means more flying for you.</>,
                      <><strong className="text-navy-700">Weather:</strong> good flying weather means fewer delays.</>,
                      <><strong className="text-navy-700">Cost vs quality:</strong> compare the full cost, not just the headline fee.</>,
                    ]}
                  />
                </div>
              </section>

              <section>
                <StepHeading n={7} id="flying-hours">Complete 200 hours of flying</StepHeading>
                <p>The DGCA requires at least 200 hours of flight time for a CPL. This includes:</p>
                <div className="not-prose overflow-hidden rounded-[var(--radius-lg)] border border-line">
                  <table className="w-full border-collapse text-left">
                    <caption className="sr-only">Minimum CPL flying hours</caption>
                    <thead>
                      <tr className="bg-navy-700 text-white">
                        <th scope="col" className="w-24 px-5 py-3 type-kicker font-medium">Hours</th>
                        <th scope="col" className="px-5 py-3 type-kicker font-medium">Requirement</th>
                      </tr>
                    </thead>
                    <tbody>
                      {HOURS.map((h, i) => (
                        <tr key={h.hours} className={i % 2 ? 'bg-cloud' : 'bg-canvas'}>
                          <td className="px-5 py-4 align-top font-mono text-lg font-medium text-sky-700">{h.hours}</td>
                          <td className="px-5 py-4 text-[0.95rem] leading-relaxed text-ink">{h.req}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="border-t border-line bg-cloud px-5 py-2 text-xs text-ink-muted">Last checked: {HOURS_CHECKED}</p>
                </div>
                <p>Flying training usually takes 10 to 12 months, depending on weather and how regularly you fly.</p>
              </section>

              <section>
                <StepHeading n={8} id="rtr">Get licensed to talk on the radio</StepHeading>
                <p>
                  Pilots talk to air traffic control in a precise radio language. You&apos;ll pass the RTR(A) (Radio
                  Telephony Restricted, Aeronautical) exam, which is now conducted by the DGCA. This lets you hold the
                  radio licence you need for your CPL.
                </p>
              </section>

              <section>
                <StepHeading n={9} id="skill-tests">Clear your skill tests and apply for your CPL</StepHeading>
                <p>
                  A DGCA-approved examiner flies with you to test your handling, navigation and emergency procedures.
                  Think of it as a driving test at 5,000 feet. Then submit your application to the DGCA with:
                </p>
                <div className="not-prose rounded-[var(--radius-lg)] bg-cloud p-5 sm:p-6">
                  <CheckList
                    columns={2}
                    items={[
                      'Class 1 medical certificate',
                      'Proof of passing all DGCA theory exams',
                      'Your logbook with all flying hours',
                      'Skill test reports',
                      'Your RTR(A) / radio licence',
                    ]}
                  />
                </div>
                <p>Once approved, you receive your Commercial Pilot Licence.</p>
              </section>

              <section>
                <StepHeading n={10} id="airline-career">Start your airline career</StepHeading>
                <ul>
                  <li>Watch for cadet and First Officer openings at Indian and international airlines.</li>
                  <li>Prepare for each airline&apos;s written tests, simulator checks and interviews.</li>
                  <li>Once selected, you&apos;ll do a type rating to fly that airline&apos;s specific aircraft.</li>
                </ul>
                <Callout variant="note" title="Want the Air Force route instead?">
                  If you&apos;re aiming for the Indian Air Force, Army or Navy flying branch, you&apos;ll face the CPSS — a one-attempt aptitude test.{' '}
                  <Link href="/blog/cpss-one-attempt-explained" className="font-semibold text-sky-700 underline underline-offset-2">
                    CPSS explained: what it tests and how to prepare
                  </Link>
                </Callout>
              </section>

              <section id="tips">
                <h2>Bonus: tips for the journey</h2>
                <div className="not-prose grid gap-4 sm:grid-cols-2">
                  {[
                    { t: 'Plan your finances early.', d: 'Pilot training is one of the costliest professional courses in India. Know the full cost before you start.', link: { href: '/fee-structure', label: 'See the CPL fee structure' } },
                    { t: 'Explore education loans.', d: 'Several lenders fund pilot training.', link: { href: '/education-loan', label: 'How education loans work' } },
                    { t: 'Learn deeply.', d: 'Shortcuts get you through an exam, not through a real flight.' },
                    { t: 'Look after your health.', d: 'Pilots take medicals throughout their careers.' },
                    { t: 'Stay current.', d: 'Rules, aircraft and airlines change. Keep reading.' },
                    { t: 'Build your network.', d: 'Instructors, seniors and fellow cadets open doors.' },
                  ].map((tip) => (
                    <div key={tip.t} className="rounded-[var(--radius-lg)] border border-line bg-canvas p-5">
                      <p className="font-semibold text-navy-700">{tip.t}</p>
                      <p className="mt-1 text-[0.95rem] leading-relaxed text-ink-muted">{tip.d}</p>
                      {tip.link && (
                        <Link href={tip.link.href} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:underline">
                          {tip.link.label} <ArrowRight size={14} aria-hidden />
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* inline end CTA */}
              <section className="not-prose rounded-[var(--radius-xl)] border border-sky-200 bg-sky-50 p-6 sm:p-8">
                <p className="font-display text-xl font-semibold text-navy-700 sm:text-2xl">Want someone to walk this path with you?</p>
                <p className="mt-2 text-ink-muted">
                  Book a free counselling call. We&apos;ll check your eligibility and map out your first three steps.
                </p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <EnquiryButton course="cpl" size="md" />
                  <Button variant="outline" href="/courses/commercial-pilot">
                    Explore the CPL Programme
                  </Button>
                </div>
              </section>

              {/* Read next — blog cards */}
              <section className="not-prose">
                <div className="flex items-center gap-3">
                  <BookOpen size={20} className="text-sky-700" aria-hidden />
                  <h2 className="type-h3 text-navy-700">Read next</h2>
                </div>
                <p className="mt-2 type-body text-ink-muted">Deep dives on the topics covered in this guide.</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {BLOG_POSTS.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/blog/${p.slug}`}
                      className="group flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-line bg-canvas transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-[var(--shadow-md)]"
                    >
                      <PostCover post={p} className="aspect-[16/8]" />
                      <div className="flex flex-1 flex-col p-4">
                        <p className="type-kicker text-sky-700">{p.category.toUpperCase()}</p>
                        <h3 className="mt-1 text-sm font-semibold leading-snug text-navy-700 group-hover:text-sky-700 text-balance">{p.title}</h3>
                        <p className="mt-2 flex items-center gap-3 text-xs text-ink-muted">
                          <span className="inline-flex items-center gap-1"><Clock size={12} aria-hidden /> {p.readingTime}</span>
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            </article>
          </div>
        </Container>
      </section>

      <CTABand course="cpl" />
    </>
  );
}
