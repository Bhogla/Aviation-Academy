import type { Metadata } from 'next';
import { Award, Clock, HelpCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Container from '@/components/ui/Container';
import PageHero from '@/components/page/PageHero';
import QuizApp from '@/components/quiz/QuizApp';
import { abs } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Aviation Scholarship Quiz | Win up to 20% Scholarship',
  description:
    'Take the free 20-question aviation quiz in 10 minutes. Score well and win a scholarship of up to 20% on your Future Wings programme. No registration fee, no catch.',
  alternates: { canonical: abs('/scholarship-quiz') },
};

export default function ScholarshipQuizPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Scholarship Quiz', href: '/scholarship-quiz' }]}
        kicker="MERIT-BASED SUPPORT"
        title="Aviation scholarship quiz"
        intro="We believe cost should not be the only thing standing between you and an aviation career. This quiz is one way we try to help: score well, and earn a scholarship toward your Future Wings programme fee."
      />

      {/* What the scholarship offers */}
      <section className="py-12 md:py-16">
        <Container size="narrow">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-[var(--radius-lg)] border border-line bg-canvas p-6">
              <Award size={24} className="text-sky-700 mb-3" aria-hidden />
              <h2 className="type-h4 text-navy-700">Up to 20% off your programme fee</h2>
              <p className="mt-2 type-small text-ink-muted">
                The scholarship is a percentage discount applied to your Future Wings course fee. The exact percentage depends on your quiz score: 20% for top scorers, 15% for strong results, and 10% for good attempts.
              </p>
            </div>
            <div className="rounded-[var(--radius-lg)] border border-line bg-canvas p-6">
              <HelpCircle size={24} className="text-sky-700 mb-3" aria-hidden />
              <h2 className="type-h4 text-navy-700">Who can take the quiz</h2>
              <p className="mt-2 type-small text-ink-muted">
                Anyone considering a Future Wings programme — Commercial Pilot Licence (CPL) ground school, cabin crew, ground staff or CPSS coaching. The quiz is free and takes about 10 minutes. You get one attempt.
              </p>
            </div>
            <div className="rounded-[var(--radius-lg)] border border-line bg-canvas p-6">
              <Clock size={24} className="text-sky-700 mb-3" aria-hidden />
              <h2 className="type-h4 text-navy-700">How it works</h2>
              <p className="mt-2 type-small text-ink-muted">
                20 multiple-choice questions on basic aviation knowledge — the kind of things you will study in ground school. Answer within the 10-minute timer. Your score and scholarship code (if earned) appear immediately. Mention the code when you enrol.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* The quiz itself */}
      <QuizApp />

      {/* After the quiz: what happens next */}
      <section className="py-12 md:py-16 bg-cloud">
        <Container size="narrow">
          <h2 className="type-h3 text-navy-700 mb-4">After the quiz</h2>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-100 font-mono text-sm font-medium text-sky-700">1</span>
              <p className="type-body text-ink-muted"><strong className="text-navy-700">Score displayed instantly.</strong> You will see your result and the scholarship tier you qualified for right away.</p>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-100 font-mono text-sm font-medium text-sky-700">2</span>
              <p className="type-body text-ink-muted"><strong className="text-navy-700">Save your scholarship code.</strong> The code is valid for 30 days from the date you take the quiz.</p>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-100 font-mono text-sm font-medium text-sky-700">3</span>
              <p className="type-body text-ink-muted"><strong className="text-navy-700">Book a counselling call.</strong> Share the code with your counsellor when you discuss your programme and fee.</p>
            </li>
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-[var(--radius-md)] border-2 border-sky-700 px-5 py-3 type-small font-semibold text-sky-700 hover:bg-sky-700 hover:text-white transition-all"
            >
              Explore courses <ArrowRight size={16} aria-hidden />
            </Link>
            <Link
              href="/education-loan"
              className="inline-flex items-center gap-2 rounded-[var(--radius-md)] border border-line px-5 py-3 type-small font-semibold text-navy-700 hover:bg-cloud transition-all"
            >
              Education loan options
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
