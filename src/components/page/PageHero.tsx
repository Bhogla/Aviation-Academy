'use client';

import { cn } from '@/lib/cn';
import Container from '@/components/ui/Container';
import Kicker from '@/components/ui/Kicker';
import Breadcrumbs, { type Crumb } from '@/components/page/Breadcrumbs';
import { HeroSequence, HeroSlot } from '@/components/motion/HeroSequence';
import Reveal from '@/components/motion/Reveal';

interface PageHeroProps {
  crumbs: Crumb[];
  kicker?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  actions?: React.ReactNode;
  /** Small row under the actions (notice, trust line, meta). */
  footnote?: React.ReactNode;
  /** Right-hand visual on desktop (image, illustration, card). Shown below the text on mobile. */
  aside?: React.ReactNode;
  /** Full-width row below the text column, outside the max-w-2xl constraint. */
  banner?: React.ReactNode;
  /** Extra bottom padding when something overlaps the hero's bottom edge. */
  overlap?: boolean;
  className?: string;
}

/** Light sky hero used on every inner page. Clears the fixed header. */
export default function PageHero({
  crumbs,
  kicker,
  title,
  intro,
  actions,
  footnote,
  aside,
  banner,
  overlap = false,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        'relative isolate pt-24 md:pt-32',
        overlap ? 'pb-24 md:pb-32' : 'pb-14 md:pb-20',
        className
      )}
      style={{ background: 'var(--grad-sky)' }}
    >
      {/* Soft decorative rings — clipped so they never cause horizontal scroll */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-40 -top-24 h-[520px] w-[520px] rounded-full border-[48px] border-sky-100/70" />
        <div className="absolute right-24 top-40 hidden h-40 w-40 rounded-full border border-dashed border-sky-300/70 lg:block" />
      </div>

      <Container>
        <Breadcrumbs items={crumbs} />

        <div className={cn('grid items-center gap-10', aside ? 'lg:grid-cols-[1.15fr_1fr] lg:gap-14' : undefined)}>
          {/* Text column — HeroSequence staggers kicker → h1 → intro → actions → footnote */}
          <HeroSequence className="max-w-2xl">
            {kicker && (
              <HeroSlot>
                <Kicker>{kicker}</Kicker>
              </HeroSlot>
            )}

            {/* h1 — y only, never opacity:0 (LCP rule) */}
            <HeroSlot yOnly>
              <h1 className="type-h1 text-navy-700 text-balance">{title}</h1>
            </HeroSlot>

            {intro && (
              <HeroSlot>
                <div className="type-body-lg mt-5 max-w-[60ch] text-ink-muted text-pretty">{intro}</div>
              </HeroSlot>
            )}

            {actions && (
              <HeroSlot>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div>
              </HeroSlot>
            )}

            {footnote && (
              <HeroSlot>
                <div className="mt-6">{footnote}</div>
              </HeroSlot>
            )}
          </HeroSequence>

          {/* Aside — fades up 0.15s after text sequence starts */}
          {aside && (
            <Reveal delay={0.15} variant="fade" className="relative">
              {aside}
            </Reveal>
          )}
        </div>

        {banner && (
          <Reveal delay={0.25} variant="fade">
            <div className="mt-8">{banner}</div>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
