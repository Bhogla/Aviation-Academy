import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Building2, GraduationCap, Landmark, ShieldCheck, Quote } from 'lucide-react';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import PageHero from '@/components/page/PageHero';
import SectionHeader from '@/components/page/SectionHeader';
import FeeTable from '@/components/page/FeeTable';
import CheckList from '@/components/page/CheckList';
import Callout from '@/components/page/Callout';
import Reveal from '@/components/page/Reveal';
import EnquiryButton from '@/components/enquiry/EnquiryButton';
import CTABand from '@/components/layout/CTABand';
import { CPL_FEE_TABLE, CPL_FEE_TOTAL, CPL_FEE_INCLUDES, GROUND_SCHOOL_FEES } from '@/data/courses';
import { CONTACT } from '@/data/site';
import { abs } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'CPL Fee Structure | Commercial Pilot Training Fees',
  description: `Full CPL fee structure at Future Wings Aviation Academy: ${CPL_FEE_TOTAL} paid in 8 milestones that follow your training. Ground school from ${GROUND_SCHOOL_FEES.base}.`,
  alternates: { canonical: abs('/feestructure') },
  openGraph: { url: abs('/feestructure'), title: 'CPL fee structure' },
};

const NOTES = [
  'Admission depends on meeting eligibility criteria and document verification.',
  'Training timelines can vary with weather, operational factors and student performance.',
  'Medical tests, examination fees, visa charges and government fees (if applicable) are paid separately.',
];

/** Rough phase grouping of the 8 milestones for the visual bar. */
const PHASES = [
  { label: 'Ground school', rows: ['01', '02'], className: 'bg-sky-300' },
  { label: 'Flying, 200 hours', rows: ['03', '04', '05', '06'], className: 'bg-sky-700' },
  { label: 'Licence & RTR(A)', rows: ['07', '08'], className: 'bg-navy-700' },
];

const toNumber = (amt: string) => Number(amt.replace(/[^\d]/g, ''));

export default function FeeStructurePage() {
  const total = CPL_FEE_TABLE.reduce((a, r) => a + toNumber(r.amount), 0);
  const phases = PHASES.map((p) => {
    const sum = CPL_FEE_TABLE.filter((r) => p.rows.includes(r.num)).reduce((a, r) => a + toNumber(r.amount), 0);
    return { ...p, sum, pct: (sum / total) * 100 };
  });

  return (
    <>
      <PageHero
        crumbs={[{ name: 'Fee Structure', href: '/feestructure' }]}
        kicker="COMMERCIAL PILOT TRAINING"
        title="CPL fee structure"
        intro="Transparent fees, paid in milestones that follow your training progress. You never pay for flying you haven't reached yet."
        actions={
          <>
            <EnquiryButton course="cpl">Get My Cost Breakdown</EnquiryButton>
            <Button variant="outline" size="lg" href="/educationloan">
              Education Loans
            </Button>
          </>
        }
        aside={
          <div className="rounded-[var(--radius-xl)] border border-line bg-canvas p-6 shadow-[var(--shadow-lg)] sm:p-8">
            <p className="type-kicker text-sky-700">TOTAL COURSE FEE</p>
            <p className="mt-2 font-mono text-4xl font-semibold tracking-tight text-navy-700 sm:text-5xl">{CPL_FEE_TOTAL}</p>
            <p className="mt-1 type-small text-ink-muted">Paid in 8 milestones · 200 flying hours</p>
            <div className="mt-6 flex h-3 overflow-hidden rounded-full bg-cloud" role="img" aria-label="Share of fees by training phase">
              {phases.map((p) => (
                <span key={p.label} className={p.className} style={{ width: `${p.pct}%` }} />
              ))}
            </div>
            <ul className="mt-4 space-y-2">
              {phases.map((p) => (
                <li key={p.label} className="flex items-center justify-between gap-3 text-sm">
                  <span className="flex items-center gap-2 text-ink">
                    <span className={`h-2.5 w-2.5 rounded-full ${p.className}`} aria-hidden />
                    {p.label}
                  </span>
                  <span className="font-mono text-navy-700">₹{p.sum.toLocaleString('en-IN')}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-[var(--radius-md)] bg-sky-50 px-4 py-3 text-sm text-navy-700">
              <strong className="font-semibold">Ground school only:</strong> {GROUND_SCHOOL_FEES.base}, or{' '}
              {GROUND_SCHOOL_FEES.withPg} with PG stay
            </div>
          </div>
        }
      />

      {/* What's included */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <Reveal>
              <SectionHeader kicker="WHAT YOU PAY FOR" title="What the programme covers" />
              <CheckList items={CPL_FEE_INCLUDES} />
            </Reveal>
            <Reveal delay={0.1} className="flex">
              <figure className="relative isolate flex w-full flex-col justify-center overflow-hidden rounded-[var(--radius-xl)] p-8 text-white md:p-10">
                <div className="absolute inset-0 -z-10" style={{ background: 'var(--grad-altitude)' }} aria-hidden />
                <Quote size={36} className="fill-current text-sky-300/60" aria-hidden />
                <blockquote className="mt-4 font-display text-2xl font-semibold leading-snug text-white text-balance">
                  &ldquo;Our job is to help you turn the dream into a licence, with the right guidance and no surprises.&rdquo;
                </blockquote>
                <figcaption className="mt-5 type-small text-navy-200">Future Wings Aviation Academy</figcaption>
              </figure>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Milestones */}
      <section className="bg-cloud py-16 md:py-24" id="milestones">
        <Container>
          <SectionHeader
            kicker="MILESTONE PAYMENTS"
            title="Pay as you progress."
            intro="Each payment is due only when you reach that stage of training."
          />
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-10">
            <FeeTable
              caption="CPL milestone fee table"
              rows={CPL_FEE_TABLE.map((r) => ({ num: r.num, label: r.milestone, amount: r.amount }))}
              total={{ label: 'Total course fee', amount: CPL_FEE_TOTAL }}
            />
            <div className="space-y-5">
              <div className="rounded-[var(--radius-lg)] border border-line bg-canvas p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-100">
                    <GraduationCap size={18} className="text-sky-700" aria-hidden />
                  </span>
                  <h3 className="type-h4 text-navy-700">Ground school only</h3>
                </div>
                <p className="mt-3 type-body text-ink-muted text-pretty">
                  Joining only for DGCA ground classes? Ground school is{' '}
                  <strong className="font-mono text-navy-700">{GROUND_SCHOOL_FEES.base}</strong>, or{' '}
                  <strong className="font-mono text-navy-700">{GROUND_SCHOOL_FEES.withPg}</strong> with PG accommodation in Dehradun.
                </p>
              </div>
              <div className="rounded-[var(--radius-lg)] border border-line bg-canvas p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-100">
                    <Building2 size={18} className="text-sky-700" aria-hidden />
                  </span>
                  <h3 className="type-h4 text-navy-700">Important notes</h3>
                </div>
                <ul className="mt-3 space-y-2">
                  {NOTES.map((n) => (
                    <li key={n} className="flex gap-2 type-small text-ink-muted">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Paying fees */}
      <section className="py-16 md:py-24">
        <Container size="narrow">
          <SectionHeader kicker="PAYING FEES" title="Pay safely, every time." />
          <Callout variant="warning" title="Confirm before every transfer">
            Pay only into the academy&apos;s official bank account. Call{' '}
            <a href={CONTACT.phone1Tel} className="font-semibold underline underline-offset-2">
              {CONTACT.phone1}
            </a>{' '}
            to confirm the details before every transfer.
          </Callout>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Link
              href="/bankdetails"
              className="group flex items-center gap-4 rounded-[var(--radius-lg)] border border-line bg-canvas p-5 transition-all hover:border-sky-300 hover:shadow-[var(--shadow-md)]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-700">
                <ShieldCheck size={20} className="text-white" aria-hidden />
              </span>
              <span className="flex-1">
                <span className="block font-semibold text-navy-700">View bank details</span>
                <span className="block type-small text-ink-muted">Official HDFC account and payment reference</span>
              </span>
              <ArrowRight size={18} className="text-sky-700 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
            <Link
              href="/educationloan"
              className="group flex items-center gap-4 rounded-[var(--radius-lg)] border border-line bg-canvas p-5 transition-all hover:border-sky-300 hover:shadow-[var(--shadow-md)]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sky-100">
                <Landmark size={20} className="text-sky-700" aria-hidden />
              </span>
              <span className="flex-1">
                <span className="block font-semibold text-navy-700">Need help with funding?</span>
                <span className="block type-small text-ink-muted">See how education loans work</span>
              </span>
              <ArrowRight size={18} className="text-sky-700 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </div>
        </Container>
      </section>

      <CTABand
        kicker="COST BREAKDOWN"
        heading="Want a cost breakdown for your situation?"
        text="Book a free call. We'll go through every rupee, including medicals and exam fees."
        course="cpl"
        secondary="call"
      />
    </>
  );
}
