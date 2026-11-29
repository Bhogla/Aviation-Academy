'use client';

import { Wifi, MapPin } from 'lucide-react';
import Container from '@/components/ui/Container';
import Kicker from '@/components/ui/Kicker';
import SectionHeading from '@/components/ui/SectionHeading';
import CheckList from '@/components/page/CheckList';
import { useEnquiry } from '@/components/enquiry/EnquiryProvider';
import Reveal from '@/components/motion/Reveal';

const ONLINE = [
  'Live interactive classes',
  'Recorded revision support',
  'Mock tests on your phone or laptop',
  'Join from any city in India',
];

const OFFLINE = [
  'Classroom training at 363 Chakkitola Road',
  'Doubt-clearing in person',
  'PG accommodation support',
  'Calm, focused city, away from metro noise',
];

export default function StudyModesSection() {
  const { open } = useEnquiry();

  return (
    <section className="py-16 md:py-24 bg-canvas" aria-label="Study modes">
      <Container>
        <Reveal className="max-w-4xl mx-auto text-center mb-12">
          <Kicker>STUDY MODES</Kicker>
          <SectionHeading className="mt-3 mb-4 text-balance">
            Live online classes or a seat in Dehradun. Same faculty, same results.
          </SectionHeading>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto items-stretch">
          {/* Online card — slides from left */}
          <Reveal variant="slide-left" className="h-full">
            <div className="h-full flex flex-col rounded-[var(--radius-xl)] border-2 border-sky-200 p-6 md:p-10 bg-sky-50">
              <div className="w-14 h-14 rounded-full bg-sky-100 flex items-center justify-center mb-5 shrink-0">
                <Wifi size={24} className="text-sky-700" aria-hidden />
              </div>
              <h3 className="type-h3 text-navy-700 mb-6">Online</h3>
              <CheckList items={ONLINE} variant="dark" />
            </div>
          </Reveal>

          {/* Offline card — slides from right */}
          <Reveal variant="slide-right" delay={0.1} className="h-full">
            <div
              className="h-full flex flex-col rounded-[var(--radius-xl)] border-2 border-transparent p-6 md:p-10 text-white"
              style={{ background: 'var(--grad-altitude)' }}
            >
              <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center mb-5 shrink-0">
                <MapPin size={24} className="text-sky-300" aria-hidden />
              </div>
              <h3 className="type-h3 text-white mb-6">Offline · Dehradun</h3>
              <CheckList items={OFFLINE} variant="light" />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="text-center mt-10">
          <p className="type-body text-ink-muted max-w-md mx-auto text-pretty">
            Not sure which suits you?{' '}
            <button
              type="button"
              onClick={() => open()}
              className="text-sky-700 underline underline-offset-2 hover:text-sky-900 transition-colors cursor-pointer"
            >
              Book a free counselling call
            </button>
            {' '}and we&apos;ll help you decide.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
