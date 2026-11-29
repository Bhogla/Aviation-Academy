'use client';

import { Trophy, Timer, ListChecks } from 'lucide-react';
import Container from '@/components/ui/Container';
import Kicker from '@/components/ui/Kicker';
import Button from '@/components/ui/Button';
import Reveal from '@/components/motion/Reveal';
import { Stagger, StaggerItem } from '@/components/motion/Stagger';

export default function QuizTeaserSection() {
  return (
    <section className="bg-canvas py-16 md:py-24" aria-label="Scholarship quiz">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[var(--radius-xl)] border border-sky-200 bg-sky-50 px-6 py-10 md:px-12 md:py-14">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 -z-10 h-72 w-72 rounded-full border-[36px] border-sky-100"
          />
          <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
            <Reveal>
              <div>
                <Kicker>SCHOLARSHIP QUIZ</Kicker>
                <h2 className="type-h2 text-navy-700 text-balance">Think you&rsquo;ve got a pilot&rsquo;s brain?</h2>
                <p className="type-body-lg mt-4 max-w-xl text-ink-muted text-pretty">
                  20 questions. 10 minutes. Score well and win a scholarship of up to 20% on your programme.
                </p>
                <div className="mt-8">
                  <Button variant="primary" size="lg" href="/scholarship-quiz">
                    Take the Scholarship Quiz
                  </Button>
                </div>
              </div>
            </Reveal>

            <Stagger as="ul" className="grid grid-cols-3 gap-3 lg:grid-cols-1" delay={0.1}>
              {[
                { icon: ListChecks, label: '20 questions', sub: 'Multiple choice' },
                { icon: Timer,      label: '10 minutes',  sub: 'One attempt'      },
                { icon: Trophy,     label: 'Up to 20%',   sub: 'Scholarship'      },
              ].map(({ icon: Icon, label, sub }) => (
                <StaggerItem
                  key={label}
                  as="li"
                  variant="scale-in"
                  className="flex flex-col items-center gap-2 rounded-[var(--radius-lg)] bg-canvas p-4 text-center shadow-[var(--shadow-sm)] lg:flex-row lg:gap-4 lg:text-left"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-100">
                    <Icon size={18} className="text-sky-700" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-semibold leading-tight text-navy-700">{label}</span>
                    <span className="block text-xs text-ink-muted">{sub}</span>
                  </span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </Container>
    </section>
  );
}
