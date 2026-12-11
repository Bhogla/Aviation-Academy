'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ListChecks,
  Timer,
  Award,
  EyeOff,
  Clock,
  RefreshCw,
  Wifi,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  MessageCircle,
  Send,
} from 'lucide-react';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Kicker from '@/components/ui/Kicker';
import Breadcrumbs from '@/components/page/Breadcrumbs';
import { useEnquiry } from '@/components/enquiry/EnquiryProvider';
import {
  QUIZ_QUESTIONS,
  QUIZ_DURATION_SECONDS,
  QUIZ_MAX_TAB_SWITCHES,
  SCHOLARSHIP_BANDS,
  QUIZ_RULES,
} from '@/data/quiz';
import { CONTACT } from '@/data/site';
import { submitLead } from '@/lib/lead';
import { waLink } from '@/lib/whatsapp';
import { cn } from '@/lib/cn';

type Stage = 'intro' | 'quiz' | 'result';

interface PreparedQuestion {
  id: string;
  question: string;
  options: string[]; // shuffled
  correct: number; // index in shuffled options
  explanation: string;
}

interface Result {
  score: number;
  percent: number; // scholarship percent, 0 if none
  code: string | null;
  endedEarly: boolean;
  takenAt: string;
}

const STORAGE_KEY = 'fw_quiz_attempts';
const TOTAL = QUIZ_QUESTIONS.length;
const LETTERS = ['A', 'B', 'C', 'D', 'E'];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function prepare(): PreparedQuestion[] {
  return shuffle(QUIZ_QUESTIONS).map((q) => {
    const order = shuffle(q.options.map((_, i) => i));
    return {
      id: q.id,
      question: q.question,
      options: order.map((i) => q.options[i]),
      correct: order.indexOf(q.answer),
      explanation: q.explanation,
    };
  });
}

function bandFor(score: number) {
  return SCHOLARSHIP_BANDS.find((b) => score >= b.min)?.percent ?? 0;
}

function readAttempts(): Record<string, Result> {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
  } catch {
    return {};
  }
}

function saveAttempt(phone: string, r: Result) {
  try {
    const all = readAttempts();
    all[phone] = r;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    /* storage unavailable */
  }
}

const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

/* ─────────────────────────────────────────────────────────────────────────── */

export default function QuizApp() {
  const [stage, setStage] = useState<Stage>('intro');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [previous, setPrevious] = useState<Result | null>(null);

  const [questions, setQuestions] = useState<PreparedQuestion[]>([]);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [current, setCurrent] = useState(0);
  const [remaining, setRemaining] = useState(QUIZ_DURATION_SECONDS);
  const [switches, setSwitches] = useState(0);
  const [warning, setWarning] = useState<string | null>(null);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const finished = useRef(false);
  const topRef = useRef<HTMLDivElement>(null);

  const cleanPhone = phone.replace(/\D/g, '').slice(-10);

  /* ── start ─────────────────────────────────────────────────────────────── */
  const start = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: typeof errors = {};
    if (!name.trim()) errs.name = 'Please enter your name.';
    if (cleanPhone.length !== 10) errs.phone = 'Please enter a valid 10-digit mobile number.';
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(errs.name ? 'quiz-name' : 'quiz-phone')?.focus();
      return;
    }
    if (QUIZ_RULES.oneAttemptPerNumber) {
      const prev = readAttempts()[cleanPhone];
      if (prev) {
        setPrevious(prev);
        return;
      }
    }
    const qs = prepare();
    finished.current = false;
    setQuestions(qs);
    setAnswers(Array(qs.length).fill(null));
    setCurrent(0);
    setRemaining(QUIZ_DURATION_SECONDS);
    setSwitches(0);
    setWarning(null);
    setStage('quiz');
    window.scrollTo({ top: 0 });
  };

  /* ── finish ────────────────────────────────────────────────────────────── */
  const finish = useCallback(
    (endedEarly = false) => {
      if (finished.current) return;
      finished.current = true;
      const score = questions.reduce((a, q, i) => a + (answers[i] === q.correct ? 1 : 0), 0);
      const percent = bandFor(score);
      const r: Result = {
        score,
        percent,
        code: percent ? `FW-${cleanPhone.slice(-4)}-${percent}` : null,
        endedEarly,
        takenAt: new Date().toISOString(),
      };
      setResult(r);
      saveAttempt(cleanPhone, r);
      setStage('result');
      setConfirmSubmit(false);
      window.scrollTo({ top: 0 });
      void submitLead({
        name: name.trim(),
        phone: cleanPhone,
        course: 'not-sure',
        page: '/scholarship-quiz',
        quiz_score: `${score}/${TOTAL}`,
        message: `Scholarship quiz: ${score}/${TOTAL}${percent ? `, ${percent}% scholarship, code ${r.code}` : ', no scholarship band'}${endedEarly ? ' (attempt ended early)' : ''}`,
      });
    },
    [answers, questions, cleanPhone, name]
  );

  /* ── timer ─────────────────────────────────────────────────────────────── */
  useEffect(() => {
    if (stage !== 'quiz') return;
    const t = window.setInterval(() => setRemaining((r) => Math.max(0, r - 1)), 1000);
    return () => window.clearInterval(t);
  }, [stage]);

  useEffect(() => {
    if (stage === 'quiz' && remaining === 0) finish(false);
  }, [remaining, stage, finish]);

  /* ── tab switching + refresh guard ─────────────────────────────────────── */
  useEffect(() => {
    if (stage !== 'quiz') return;
    const onVis = () => {
      if (document.visibilityState !== 'hidden') return;
      setSwitches((n) => n + 1);
    };
    const onUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('beforeunload', onUnload);
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('beforeunload', onUnload);
    };
  }, [stage]);

  useEffect(() => {
    if (stage !== 'quiz' || switches === 0) return;
    if (switches > QUIZ_MAX_TAB_SWITCHES) {
      finish(true);
    } else {
      const left = QUIZ_MAX_TAB_SWITCHES - switches;
      setWarning(
        left === 0
          ? 'You left the quiz tab. If you switch again, your attempt will end and be submitted.'
          : `You left the quiz tab. ${left} more switch${left === 1 ? '' : 'es'} allowed before your attempt ends.`
      );
    }
  }, [switches, stage, finish]);

  /* ── keyboard: 1–4 / A–D to answer, arrows to move ─────────────────────── */
  useEffect(() => {
    if (stage !== 'quiz') return;
    const onKey = (e: KeyboardEvent) => {
      if (confirmSubmit) return;
      const target = e.target as HTMLElement;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      const k = e.key.toLowerCase();
      const idx = ['1', '2', '3', '4'].indexOf(k) >= 0 ? Number(k) - 1 : ['a', 'b', 'c', 'd'].indexOf(k);
      if (idx >= 0 && idx < (questions[current]?.options.length ?? 0)) {
        setAnswers((a) => a.map((v, i) => (i === current ? idx : v)));
      } else if (e.key === 'ArrowRight') setCurrent((c) => Math.min(TOTAL - 1, c + 1));
      else if (e.key === 'ArrowLeft') setCurrent((c) => Math.max(0, c - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [stage, current, questions, confirmSubmit]);

  useEffect(() => {
    if (!confirmSubmit) return;
    document.getElementById('quiz-keep-going')?.focus();
    const onEsc = (e: KeyboardEvent) => e.key === 'Escape' && setConfirmSubmit(false);
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [confirmSubmit]);

  const answered = useMemo(() => answers.filter((a) => a !== null).length, [answers]);

  /* ─────────────────────────────────────────────────────────────────────── */

  if (stage === 'intro') {
    return (
      <IntroScreen
        name={name}
        phone={phone}
        errors={errors}
        previous={previous}
        onName={(v) => {
          setName(v);
          if (errors.name) setErrors((e) => ({ ...e, name: undefined }));
        }}
        onPhone={(v) => {
          setPhone(v);
          setPrevious(null);
          if (errors.phone) setErrors((e) => ({ ...e, phone: undefined }));
        }}
        onStart={start}
      />
    );
  }

  if (stage === 'result' && result) {
    return <ResultScreen name={name} result={result} questions={questions} answers={answers} />;
  }

  const q = questions[current];
  const low = remaining <= 60;

  return (
    <section className="min-h-[100dvh] bg-cloud pb-16 pt-16" aria-label="Scholarship quiz">
      {/* sticky status bar */}
      <div className="sticky top-16 z-30 border-b border-line bg-canvas/95 backdrop-blur" ref={topRef}>
        <Container className="flex h-16 items-center gap-4">
          <p className="text-sm font-semibold text-navy-700">
            Question <span className="font-mono">{current + 1}</span>
            <span className="text-ink-muted"> / {TOTAL}</span>
          </p>
          <div className="hidden flex-1 sm:block">
            <div className="h-2 overflow-hidden rounded-full bg-sky-50" role="progressbar" aria-valuemin={0} aria-valuemax={TOTAL} aria-valuenow={answered} aria-label="Questions answered">
              <div className="h-full rounded-full bg-sky-700 transition-[width] duration-300" style={{ width: `${(answered / TOTAL) * 100}%` }} />
            </div>
          </div>
          <p className="ml-auto text-sm text-ink-muted sm:ml-0">
            <span className="font-mono text-navy-700">{answered}</span> answered
          </p>
          <p
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-sm font-medium',
              low ? 'bg-amber-100 text-amber-800' : 'bg-navy-700 text-white'
            )}
            aria-live={low ? 'polite' : 'off'}
            aria-label={`Time left ${fmt(remaining)}`}
          >
            <Clock size={14} aria-hidden />
            {fmt(remaining)}
          </p>
        </Container>
        <div className="h-1 bg-sky-50 sm:hidden">
          <div className="h-full bg-sky-700 transition-[width] duration-300" style={{ width: `${(answered / TOTAL) * 100}%` }} />
        </div>
      </div>

      <Container size="narrow" className="pt-8 md:pt-12">
        {warning && (
          <div className="mb-6 flex items-start gap-3 rounded-[var(--radius-lg)] border border-amber-400 bg-amber-100 p-4 text-navy-700" role="alert">
            <AlertTriangle size={20} className="mt-0.5 shrink-0 text-amber-800" aria-hidden />
            <p className="flex-1 type-small">{warning}</p>
            <button type="button" onClick={() => setWarning(null)} className="type-small font-semibold text-amber-800 underline">
              OK
            </button>
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_220px]">
          <fieldset className="rounded-[var(--radius-xl)] border border-line bg-canvas p-6 shadow-[var(--shadow-sm)] sm:p-8">
            <legend className="sr-only">Question {current + 1}</legend>
            <p className="type-kicker text-sky-700">QUESTION {String(current + 1).padStart(2, '0')}</p>
            <h2 className="mt-3 font-display text-xl font-semibold leading-snug text-navy-700 sm:text-2xl text-balance">{q.question}</h2>

            <div className="mt-6 grid gap-3" role="radiogroup" aria-label="Answer options">
              {q.options.map((opt, i) => {
                const selected = answers[current] === i;
                return (
                  <button
                    key={opt}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setAnswers((a) => a.map((v, j) => (j === current ? i : v)))}
                    className={cn(
                      'flex min-h-[56px] items-center gap-4 rounded-[var(--radius-lg)] border-[1.5px] px-4 py-3 text-left transition-all',
                      'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500',
                      selected
                        ? 'border-sky-700 bg-sky-50 shadow-[var(--shadow-sm)]'
                        : 'border-line bg-canvas hover:border-sky-300 hover:bg-cloud'
                    )}
                  >
                    <span
                      className={cn(
                        'flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-sm font-medium',
                        selected ? 'bg-sky-700 text-white' : 'bg-cloud text-navy-700'
                      )}
                    >
                      {LETTERS[i]}
                    </span>
                    <span className={cn('type-body', selected ? 'font-semibold text-navy-700' : 'text-ink')}>{opt}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex items-center justify-between gap-3 border-t border-line pt-6">
              <Button variant="outline" size="md" onClick={() => setCurrent((c) => Math.max(0, c - 1))} disabled={current === 0}>
                <ChevronLeft size={18} aria-hidden /> Previous
              </Button>
              {current < TOTAL - 1 ? (
                <Button size="md" onClick={() => setCurrent((c) => c + 1)}>
                  Next <ChevronRight size={18} aria-hidden />
                </Button>
              ) : (
                <Button size="md" onClick={() => setConfirmSubmit(true)}>
                  Submit Quiz <Send size={16} aria-hidden />
                </Button>
              )}
            </div>
            <p className="mt-4 hidden text-xs text-ink-muted md:block">Tip: press 1 to 4 to choose an answer, and the arrow keys to move.</p>
          </fieldset>

          {/* question palette */}
          <aside className="rounded-[var(--radius-xl)] border border-line bg-canvas p-5 lg:self-start">
            <p className="type-kicker mb-3 text-sky-700">ALL QUESTIONS</p>
            <ol className="grid grid-cols-10 gap-1.5 lg:grid-cols-5">
              {questions.map((qq, i) => (
                <li key={qq.id}>
                  <button
                    type="button"
                    onClick={() => setCurrent(i)}
                    aria-label={`Question ${i + 1}${answers[i] !== null ? ', answered' : ''}`}
                    aria-current={i === current ? 'step' : undefined}
                    className={cn(
                      'flex aspect-square w-full items-center justify-center rounded-[var(--radius-sm,6px)] font-mono text-xs font-medium transition-colors',
                      i === current
                        ? 'bg-navy-700 text-white'
                        : answers[i] !== null
                          ? 'bg-sky-100 text-sky-800'
                          : 'bg-cloud text-ink-muted hover:bg-sky-50'
                    )}
                  >
                    {i + 1}
                  </button>
                </li>
              ))}
            </ol>
            <Button variant="ghost" size="sm" className="mt-4 w-full" onClick={() => setConfirmSubmit(true)}>
              Submit now
            </Button>
          </aside>
        </div>
      </Container>

      {confirmSubmit && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-navy-900/60 p-4 sm:items-center" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
          <div className="w-full max-w-md rounded-[var(--radius-xl)] bg-canvas p-6 shadow-[var(--shadow-lg)]">
            <h2 id="confirm-title" className="type-h3 text-navy-700">Submit your quiz?</h2>
            <p className="mt-2 type-body text-ink-muted">
              You&apos;ve answered <strong className="text-navy-700">{answered}</strong> of {TOTAL} questions.
              {answered < TOTAL && ' Unanswered questions count as wrong.'} You can&apos;t change answers after submitting.
            </p>
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Button variant="outline" size="md" onClick={() => setConfirmSubmit(false)} id="quiz-keep-going">
                Keep going
              </Button>
              <Button size="md" onClick={() => finish(false)}>
                Yes, submit
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* ── Intro ──────────────────────────────────────────────────────────────── */

function IntroScreen({
  name,
  phone,
  errors,
  previous,
  onName,
  onPhone,
  onStart,
}: {
  name: string;
  phone: string;
  errors: { name?: string; phone?: string };
  previous: Result | null;
  onName: (v: string) => void;
  onPhone: (v: string) => void;
  onStart: (e: React.FormEvent) => void;
}) {
  const tiles = [
    { icon: ListChecks, title: `${TOTAL} questions`, text: 'Multiple choice' },
    { icon: Timer, title: `${QUIZ_DURATION_SECONDS / 60} minutes`, text: 'Auto-submits at zero' },
    { icon: Award, title: `Up to ${SCHOLARSHIP_BANDS[0].percent}%`, text: 'Scholarship' },
  ];
  const rules = [
    { icon: EyeOff, text: 'Stay on this tab. Switching tabs or windows may end your attempt.' },
    { icon: Clock, text: 'The quiz submits automatically when time runs out.' },
    { icon: RefreshCw, text: "Don't refresh the page." },
    { icon: Wifi, text: 'Use a stable internet connection.' },
  ];

  return (
    <>
      <section className="relative isolate pb-16 pt-24 md:pb-24 md:pt-32" style={{ background: 'var(--grad-sky)' }}>
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -right-40 -top-24 h-[520px] w-[520px] rounded-full border-[48px] border-sky-100/70" />
        </div>
        <Container>
          <Breadcrumbs items={[{ name: 'Scholarship Quiz', href: '/scholarship-quiz' }]} />
          <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
            <div>
              <Kicker>AVIATION QUIZ</Kicker>
              <h1 className="type-h1 text-navy-700 text-balance">Test your aviation knowledge. Win a scholarship.</h1>
              <ul className="mt-8 grid grid-cols-3 gap-3">
                {tiles.map(({ icon: Icon, title, text }) => (
                  <li key={title} className="rounded-[var(--radius-lg)] border border-line bg-canvas p-4 text-center sm:p-5">
                    <Icon size={22} className="mx-auto text-sky-700" aria-hidden />
                    <p className="mt-2 font-display text-base font-semibold text-navy-700 sm:text-lg">{title}</p>
                    <p className="text-xs text-ink-muted sm:text-sm">{text}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <p className="type-kicker mb-3 text-sky-700">BEFORE YOU START</p>
                <ul className="space-y-3">
                  {rules.map(({ icon: Icon, text }) => (
                    <li key={text} className="flex items-start gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-canvas shadow-[var(--shadow-sm)]">
                        <Icon size={15} className="text-sky-700" aria-hidden />
                      </span>
                      <span className="type-body pt-1 text-ink">{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-[var(--radius-xl)] border border-line bg-canvas p-6 shadow-[var(--shadow-lg)] sm:p-8">
              <h2 className="type-h3 text-navy-700">Start your attempt</h2>
              <p className="mt-1 type-small text-ink-muted">We need your name and number to issue your scholarship.</p>

              {previous ? (
                <div className="mt-6 rounded-[var(--radius-lg)] bg-sky-50 p-5" role="status">
                  <p className="font-semibold text-navy-700">You&apos;ve already taken the quiz with this number.</p>
                  <p className="mt-1 type-small text-ink-muted">
                    Your score was <strong className="text-navy-700">{previous.score}/{TOTAL}</strong>
                    {previous.code ? (
                      <>
                        {' '}with a {previous.percent}% scholarship. Your code is{' '}
                        <strong className="font-mono text-navy-700">{previous.code}</strong>.
                      </>
                    ) : (
                      '.'
                    )}{' '}
                    One attempt is allowed per mobile number.
                  </p>
                  <Button href={CONTACT.phone1Tel} variant="outline" size="sm" className="mt-4">
                    Call us about your result
                  </Button>
                </div>
              ) : null}

              <form onSubmit={onStart} noValidate className="mt-6 space-y-5">
                <Input id="quiz-name" label="Full name" required autoComplete="name" value={name} onChange={(e) => onName(e.target.value)} error={errors.name} />
                <Input
                  id="quiz-phone"
                  label="Mobile number"
                  required
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  placeholder="10-digit mobile"
                  value={phone}
                  onChange={(e) => onPhone(e.target.value)}
                  error={errors.phone}
                />
                <Button type="submit" size="lg" className="w-full">
                  Start Quiz
                </Button>
                <p className="type-small text-center leading-relaxed text-ink-muted">
                  By starting, you agree to be contacted by Future Wings Aviation Academy by phone or WhatsApp. We never share your details.
                </p>
              </form>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container size="narrow">
          <h2 className="type-h3 text-navy-700">How the scholarship works</h2>
          <div className="mt-6 overflow-hidden rounded-[var(--radius-lg)] border border-line">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Scholarship bands by score</caption>
              <thead>
                <tr className="bg-navy-700 text-white">
                  <th scope="col" className="px-5 py-3 type-kicker font-medium">Score</th>
                  <th scope="col" className="px-5 py-3 type-kicker font-medium">Result</th>
                </tr>
              </thead>
              <tbody>
                {SCHOLARSHIP_BANDS.map((b, i) => {
                  const upper = i === 0 ? TOTAL : SCHOLARSHIP_BANDS[i - 1].min - 1;
                  return (
                    <tr key={b.min} className={i % 2 ? 'bg-cloud' : 'bg-canvas'}>
                      <td className="px-5 py-4 font-mono text-navy-700">{b.min}–{upper}</td>
                      <td className="px-5 py-4 font-semibold text-navy-700">{b.percent}% scholarship</td>
                    </tr>
                  );
                })}
                <tr className={SCHOLARSHIP_BANDS.length % 2 ? 'bg-cloud' : 'bg-canvas'}>
                  <td className="px-5 py-4 font-mono text-navy-700">0–{SCHOLARSHIP_BANDS[SCHOLARSHIP_BANDS.length - 1].min - 1}</td>
                  <td className="px-5 py-4 text-ink-muted">No scholarship, but a free counselling call</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 type-small text-ink-muted text-pretty">
            The scholarship applies to {QUIZ_RULES.appliesTo}. One attempt per mobile number. Valid for {QUIZ_RULES.validityDays} days
            from the date of the quiz. See our <a href="/terms" className="text-sky-700 underline underline-offset-2">terms</a>.
          </p>
        </Container>
      </section>
    </>
  );
}

/* ── Result ─────────────────────────────────────────────────────────────── */

function ResultScreen({
  name,
  result,
  questions,
  answers,
}: {
  name: string;
  result: Result;
  questions: PreparedQuestion[];
  answers: (number | null)[];
}) {
  const { open } = useEnquiry();
  const first = name.trim().split(' ')[0];
  const pct = (result.score / TOTAL) * 100;
  const R = 54;
  const C = 2 * Math.PI * R;
  const share = result.percent
    ? `I scored ${result.score}/${TOTAL} on the Future Wings aviation quiz and earned a ${result.percent}% scholarship! Try it: ${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.futurewingsavn.com'}/scholarship-quiz`
    : `I took the Future Wings aviation quiz and scored ${result.score}/${TOTAL}. Try it: ${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.futurewingsavn.com'}/scholarship-quiz`;

  return (
    <>
      <section className="relative isolate pb-16 pt-24 md:pb-20 md:pt-32" style={{ background: 'var(--grad-sky)' }}>
        <Container size="narrow">
          <div className="rounded-[var(--radius-xl)] border border-line bg-canvas p-6 text-center shadow-[var(--shadow-lg)] sm:p-10">
            {result.endedEarly && (
              <p className="mx-auto mb-6 max-w-md rounded-[var(--radius-md)] bg-amber-100 px-4 py-2 type-small text-navy-700">
                Your attempt ended because you left the quiz tab too many times.
              </p>
            )}
            <div className="relative mx-auto h-36 w-36">
              <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden>
                <circle cx="60" cy="60" r={R} fill="none" stroke="var(--color-sky-50)" strokeWidth="10" />
                <circle
                  cx="60"
                  cy="60"
                  r={R}
                  fill="none"
                  stroke="var(--color-sky-700)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={C}
                  strokeDashoffset={C * (1 - pct / 100)}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-4xl font-bold text-navy-700">{result.score}</span>
                <span className="font-mono text-xs text-ink-muted">OUT OF {TOTAL}</span>
              </div>
            </div>
            <h1 className="mt-6 type-h2 text-navy-700">
              {first ? `${first}, you` : 'You'} scored {result.score}/{TOTAL}.
            </h1>

            {result.percent ? (
              <>
                <p className="mx-auto mt-3 max-w-lg type-body-lg text-ink-muted text-pretty">
                  You&apos;ve earned a <strong className="text-navy-700">{result.percent}% scholarship</strong> on your Future Wings
                  programme. Our counsellor will call you to explain how to use it.
                </p>
                <div className="mx-auto mt-6 inline-flex flex-col items-center rounded-[var(--radius-lg)] border-2 border-dashed border-sky-300 bg-sky-50 px-8 py-4">
                  <span className="type-kicker text-sky-700">YOUR SCHOLARSHIP CODE</span>
                  <span className="mt-1 font-mono text-2xl font-semibold tracking-wider text-navy-700">{result.code}</span>
                  <span className="mt-1 text-xs text-ink-muted">Valid for {QUIZ_RULES.validityDays} days</span>
                </div>
              </>
            ) : (
              <p className="mx-auto mt-3 max-w-lg type-body-lg text-ink-muted text-pretty">
                Good attempt. Aviation is learnable, and that&apos;s what we&apos;re here for. Book a free counselling call to
                see where to start.
              </p>
            )}

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button size="lg" onClick={() => open()}>
                Book Free Counselling
              </Button>
              <Button size="lg" variant="whatsapp" external href={waLink('', share)}>
                <MessageCircle size={18} aria-hidden /> Share my score on WhatsApp
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container size="narrow">
          <h2 className="type-h3 text-navy-700">Answers and explanations</h2>
          <ol className="mt-6 space-y-4">
            {questions.map((q, i) => {
              const picked = answers[i];
              const right = picked === q.correct;
              return (
                <li key={q.id} className="rounded-[var(--radius-lg)] border border-line bg-canvas p-5 sm:p-6">
                  <div className="flex items-start gap-3">
                    {right ? (
                      <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-success" aria-label="Correct" />
                    ) : (
                      <XCircle size={22} className="mt-0.5 shrink-0 text-error" aria-label="Incorrect" />
                    )}
                    <div className="min-w-0">
                      <p className="font-semibold text-navy-700">
                        <span className="font-mono text-sm text-ink-muted">{String(i + 1).padStart(2, '0')}.</span> {q.question}
                      </p>
                      <p className="mt-2 type-small text-ink">
                        Correct answer: <strong className="text-navy-700">{q.options[q.correct]}</strong>
                      </p>
                      {!right && (
                        <p className="type-small text-ink-muted">
                          Your answer: {picked === null ? <em>not answered</em> : q.options[picked]}
                        </p>
                      )}
                      <p className="mt-2 type-small text-ink-muted text-pretty">{q.explanation}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>
    </>
  );
}
