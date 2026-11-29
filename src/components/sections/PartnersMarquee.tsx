'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useReducedMotion } from 'framer-motion';
import { PARTNERS } from '@/data/site';
import Container from '@/components/ui/Container';
import Kicker from '@/components/ui/Kicker';
import SectionHeading from '@/components/ui/SectionHeading';

// Split 14 logos into two rows of 7
const ROW_A = PARTNERS.slice(0, 7);
const ROW_B = PARTNERS.slice(7);

function LogoCard({ partner }: { partner: (typeof PARTNERS)[number] }) {
  return (
    <div
      className="group mx-2 flex h-[84px] w-[164px] shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-md)] border border-line bg-canvas px-5 py-3 shadow-[var(--shadow-sm)] transition-all duration-300 hover:border-sky-300 hover:shadow-[var(--shadow-md)] md:mx-3 md:h-[100px] md:w-[200px]"
      title={partner.name}
    >
      <Image
        src={`/images/partners/${partner.file}`}
        alt={partner.alt}
        width={200}
        height={100}
        className={
          'h-full max-h-14 w-full object-contain mix-blend-multiply transition-all duration-300 ' +
          (partner.keepColour ? '' : 'contrast-125 grayscale group-hover:contrast-100 group-hover:grayscale-0')
        }
        loading="lazy"
      />
    </div>
  );
}

function MarqueeTrack({
  items,
  direction = 'left',
  speed = 40,
}: {
  items: (typeof PARTNERS)[number][];
  direction?: 'left' | 'right';
  speed?: number;
}) {
  const duplicated = [...items, ...items]; // duplicate for seamless loop

  return (
    <div className="overflow-hidden relative [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div
        className={`flex ${direction === 'right' ? 'animate-marquee-right' : 'animate-marquee-left'} hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]`}
        style={{ '--marquee-duration': `${speed}s` } as React.CSSProperties}
        role="list"
        aria-label="Flying school logos"
      >
        {duplicated.map((p, i) => (
          <div key={`${p.name}-${i}`} role="listitem">
            <LogoCard partner={p} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PartnersMarquee() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="overflow-hidden bg-canvas py-16 md:py-24" aria-label="Flying school partners">
      <Container>
        <div className="text-center mb-10">
          <Kicker>TOP FLYING SCHOOLS</Kicker>
          <SectionHeading className="mt-3 mb-4">
            Trusted aviation and training partners.
          </SectionHeading>
          <p className="type-body text-ink-muted max-w-2xl mx-auto text-pretty">
            After ground school, we help you choose and join a flying school that fits your budget, location and goals, in India or abroad.
          </p>
        </div>
      </Container>

      {/* Marquee — only when motion is OK */}
      {!prefersReduced ? (
        <div className="space-y-4">
          <MarqueeTrack items={ROW_A} direction="left" speed={45} />
          <MarqueeTrack items={ROW_B} direction="right" speed={38} />
        </div>
      ) : (
        /* Static grid for reduced motion */
        <Container>
          <div className="flex flex-wrap justify-center gap-3 py-4">
            {PARTNERS.map((p) => (
              <LogoCard key={p.name} partner={p} />
            ))}
          </div>
        </Container>
      )}

      <Container>
        <div className="mt-6 flex flex-col items-center gap-2">
          <Link
            href="/courses/commercial-pilot#how-it-works"
            className="type-small text-sky-700 font-medium hover:text-sky-800 transition-colors"
          >
            How we help you choose a flying school →
          </Link>
          <p className="text-center text-xs text-ink-muted">
            Logos belong to their respective owners. Flying school admission is subject to each school&apos;s selection process.
          </p>
        </div>
      </Container>
    </section>
  );
}
