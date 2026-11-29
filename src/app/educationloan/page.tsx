import type { Metadata } from 'next';
import { BadgeIndianRupee, Wallet, CalendarClock, UserCheck, Rocket, FileText, Info } from 'lucide-react';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import PageHero from '@/components/page/PageHero';
import SectionHeader from '@/components/page/SectionHeader';
import IconTiles from '@/components/page/IconTiles';
import CheckList from '@/components/page/CheckList';
import Reveal from '@/components/page/Reveal';
import EnquiryButton from '@/components/enquiry/EnquiryButton';
import CTABand from '@/components/layout/CTABand';
import { CONTACT } from '@/data/site';
import { abs } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Education Loan for Pilot Training | Credila Assistance',
  description:
    'Fund your pilot training with an education loan. Future Wings helps you apply through Credila (HDFC Credila) and other education lenders, with documents and fee letters.',
  alternates: { canonical: abs('/educationloan') },
  openGraph: { url: abs('/educationloan'), title: 'Education loans for pilot training' },
};

const WHY = [
  { icon: BadgeIndianRupee, title: 'Funding for eligible courses', text: 'Loans for approved aviation and pilot training programmes.' },
  { icon: Wallet, title: 'Covers key costs', text: 'Tuition, flying hours, exam fees and other training expenses.' },
  { icon: CalendarClock, title: 'Flexible repayment', text: 'Repayment plans that match your future income.' },
  { icon: UserCheck, title: 'Amount based on your profile', text: 'Decided by the lender after a credit assessment.' },
  { icon: Rocket, title: 'Apply early', text: 'Start the process even before your admission is confirmed.' },
];

const PROCESS = [
  { title: 'Apply', text: 'Submit your loan application online with the lender.' },
  { title: 'Documents & assessment', text: 'Share your documents and complete the credit check.' },
  { title: 'Sanction', text: 'Once approved, you receive a sanction letter with the loan terms.' },
  { title: 'Disbursement', text: 'The loan is paid directly to the academy as per the agreed terms.' },
];

const DOCUMENTS = [
  'Student KYC (ID and address proof)',
  'Academic records and certificates',
  'Admission letter and fee structure (we provide these)',
  'Co-applicant KYC and income documents',
  'Any other documents the lender asks for',
];

const WE_HELP = [
  'Course details and official fee structure',
  'Admission and aviation-related documents',
  'Information the lender needs from us',
  'Coordinating with the loan representative',
];

function CredilaBadge() {
  return (
    <div className="inline-flex items-center gap-3 rounded-[var(--radius-lg)] border border-line bg-canvas px-4 py-3 shadow-[var(--shadow-sm)]">
      <span className="font-display text-xl font-bold tracking-[0.12em] text-navy-700">CREDILA</span>
      <span className="h-6 w-px bg-line" aria-hidden />
      <span className="text-xs leading-tight text-ink-muted">
        Powered by
        <br />
        <span className="font-semibold text-navy-700">HDFC Credila</span>
      </span>
    </div>
  );
}

export default function EducationLoanPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Education Loan', href: '/educationloan' }]}
        kicker="EDUCATION LOAN ASSISTANCE"
        title="Education loans for pilot training"
        intro="Money shouldn't be the reason you don't fly. We help you apply for an education loan through Credila, an HDFC Credila partner, and other leading education finance companies."
        actions={
          <>
            <EnquiryButton>Talk to Admissions</EnquiryButton>
            <Button variant="outline" size="lg" href="/feestructure">
              See the Fee Structure
            </Button>
          </>
        }
        footnote={<CredilaBadge />}
        aside={
          <div className="relative mx-auto max-w-md">
            <div className="absolute -right-3 -top-3 h-full w-full rounded-[var(--radius-xl)] border-2 border-dashed border-sky-300" aria-hidden />
            <div className="relative rounded-[var(--radius-xl)] bg-canvas p-6 shadow-[var(--shadow-lg)] sm:p-8">
              <p className="type-kicker text-sky-700">YOUR LOAN, IN FOUR STEPS</p>
              <ol className="mt-5 space-y-4">
                {PROCESS.map((p, i) => (
                  <li key={p.title} className="flex items-center gap-4">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-mono text-xs font-medium ${
                        i === PROCESS.length - 1 ? 'bg-sky-700 text-white' : 'bg-sky-50 text-sky-700'
                      }`}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="font-semibold text-navy-700">{p.title}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 rounded-[var(--radius-md)] bg-cloud px-4 py-3 text-sm text-ink-muted">
                Paid directly to the academy, as per your sanction letter.
              </p>
            </div>
          </div>
        }
      />

      <section className="py-16 md:py-24">
        <Container>
          <SectionHeader kicker="WHY AN EDUCATION LOAN" title="Spread the cost. Focus on flying." />
          <IconTiles items={WHY} columns={3} />
        </Container>
      </section>

      <section className="bg-cloud py-16 md:py-24">
        <Container>
          <SectionHeader kicker="HOW IT WORKS" title="From application to disbursement." />
          <ol className="grid gap-4 md:grid-cols-4">
            {PROCESS.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.06} className="relative rounded-[var(--radius-lg)] border border-line bg-canvas p-6">
                {i < PROCESS.length - 1 && (
                  <span aria-hidden className="absolute -right-4 top-10 hidden w-4 border-t-2 border-dashed border-sky-300 md:block" />
                )}
                <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-sky-700 font-mono text-sm font-medium text-navy-700">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 type-h4 text-navy-700">{p.title}</h3>
                <p className="mt-2 type-small text-ink-muted text-pretty">{p.text}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-[var(--radius-xl)] border border-line bg-canvas p-6 sm:p-8">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sky-100">
                  <FileText size={20} className="text-sky-700" aria-hidden />
                </span>
                <h2 className="type-h3 text-navy-700">Documents usually needed</h2>
              </div>
              <CheckList items={DOCUMENTS} />
            </div>
            <div className="relative isolate overflow-hidden rounded-[var(--radius-xl)] p-6 text-white sm:p-8">
              <div className="absolute inset-0 -z-10" style={{ background: 'var(--grad-altitude)' }} aria-hidden />
              <h2 className="mb-6 type-h3 text-white">How Future Wings helps</h2>
              <CheckList items={WE_HELP} variant="light" />
              <p className="mt-8 type-small text-navy-200">
                Questions about your loan? Call{' '}
                <a href={CONTACT.phone1Tel} className="font-semibold text-white underline underline-offset-2">
                  {CONTACT.phone1}
                </a>
                .
              </p>
            </div>
          </div>

          <div className="mt-8 flex gap-4 rounded-[var(--radius-lg)] border border-line bg-cloud p-5 md:p-6" role="note">
            <Info size={20} className="mt-0.5 shrink-0 text-navy-700" aria-hidden />
            <p className="type-small text-ink-muted text-pretty">
              <strong className="font-semibold text-navy-700">Disclaimer:</strong> Education loans are given at the sole
              discretion of the lender and depend on its eligibility criteria, documents, credit assessment and policies.
              Future Wings Aviation Academy does not guarantee loan approval, amount, interest rate or terms.
            </p>
          </div>
        </Container>
      </section>

      <CTABand
        kicker="FUNDING"
        heading="Talk to our admissions team about finance."
        text={`Call ${CONTACT.phone1} or book a free call. We'll explain the loan process step by step.`}
        secondary="call"
      />
    </>
  );
}
