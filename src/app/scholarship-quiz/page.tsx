import type { Metadata } from 'next';
import QuizApp from '@/components/quiz/QuizApp';
import { abs } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Aviation Scholarship Quiz | Win up to 20% Scholarship',
  description:
    'Take the free 20-question aviation quiz in 10 minutes. Score well and win a scholarship of up to 20% on your Future Wings programme.',
  alternates: { canonical: abs('/scholarship-quiz') },
  openGraph: { url: abs('/scholarship-quiz'), title: 'Test your aviation knowledge. Win a scholarship.' },
};

export default function ScholarshipQuizPage() {
  return <QuizApp />;
}
