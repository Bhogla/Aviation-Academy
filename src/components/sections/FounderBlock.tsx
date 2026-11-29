'use client';

import Link from 'next/link';
import { m, useReducedMotion } from 'framer-motion';
import { Shield, Quote } from 'lucide-react';
import Kicker from '@/components/ui/Kicker';
import SectionHeading from '@/components/ui/SectionHeading';
import { FOUNDER } from '@/data/site';

export interface FounderBlockProps {
  /** 'homepage' = image left, text right; 'about' = text left, image right */
  imagePosition?: 'left' | 'right';
  body: React.ReactNode;
  quote: string;
  link?: { href: string; label: string };
  /** h2 text; defaults to the homepage line */
  heading?: string;
  /** Line under the heading */
  credential?: string;
}

function FounderImage({ reduced }: { reduced: boolean }) {
  const variants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  };
  const panelVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.5 } },
  };
  const chipVariants = (delay: number) => ({
    hidden: { opacity: 0, scale: 0.85 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.3, delay, ease: [0.22, 1, 0.36, 1] } },
  });

  const Wrap = reduced ? 'div' : m.div;

  return (
    <div className="relative w-full max-w-sm mx-auto lg:mx-0 lg:max-w-none">
      {/*
        The outer div has the PANEL height. The image div starts 32px higher
        so the head breaks out above. We use overflow-visible.
      */}
      <div className="relative aspect-[4/5]">

        {/* Panel background */}
        <Wrap
          {...(!reduced && {
            variants: panelVariants,
            initial: 'hidden',
            whileInView: 'visible',
            viewport: { once: true, margin: '-80px' },
          })}
          className="absolute inset-0 rounded-[var(--radius-xl)] overflow-hidden"
          style={{ background: 'linear-gradient(to bottom, #E0F2FE, #BAE6FD)' }}
        >
          {/* Decorative ring */}
          <div
            className="absolute top-[10%] left-1/2 -translate-x-1/2 aspect-square rounded-full"
            style={{
              width: '65%',
              border: '20px solid rgba(72,180,226,0.18)',
            }}
            aria-hidden
          />
          {/* Dashed flight-path arc */}
          <svg
            className="absolute inset-0 w-full h-full opacity-20"
            viewBox="0 0 400 500"
            fill="none"
            aria-hidden
          >
            <path
              d="M 60 420 Q 200 80 340 220"
              stroke="#48B4E2"
              strokeWidth="2"
              strokeDasharray="8 6"
              fill="none"
            />
          </svg>
        </Wrap>

        {/* Image — overflows panel by 32px at top */}
        <Wrap
          {...(!reduced && {
            variants: variants,
            initial: 'hidden',
            whileInView: 'visible',
            viewport: { once: true, margin: '-80px' },
          })}
          className="absolute inset-x-0 bottom-0 z-10"
          style={{ top: '-32px' }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={FOUNDER.image.src}
            srcSet={FOUNDER.image.srcSet}
            sizes="(min-width: 1024px) 480px, 90vw"
            width={FOUNDER.image.width}
            height={FOUNDER.image.height}
            alt={FOUNDER.image.alt}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-contain object-bottom select-none"
            style={{ userSelect: 'none', pointerEvents: 'none' }}
          />
        </Wrap>

        {/* Chip 1 (bottom-left): Ex-IAF credential */}
        <Wrap
          {...(!reduced && {
            variants: chipVariants(0.3),
            initial: 'hidden',
            whileInView: 'visible',
            viewport: { once: true },
          })}
          className="absolute bottom-5 left-5 z-20 bg-canvas rounded-[var(--radius-lg)]
            shadow-[var(--shadow-md)] p-3 items-center gap-3 max-w-[220px] hidden md:flex"
        >
          <div className="w-8 h-8 rounded-full bg-sky-100 flex items-center justify-center shrink-0">
            <Shield size={14} className="text-sky-700" aria-hidden />
          </div>
          <div>
            <p className="type-small font-semibold text-navy-700 leading-tight">Ex-Indian Air Force</p>
            <p className="text-ink-muted leading-tight" style={{ fontSize: '0.7rem' }}>
              Military &amp; commercial flying experience
            </p>
          </div>
        </Wrap>

        {/* Chip 2 (top-right): students mentored */}
        <Wrap
          {...(!reduced && {
            variants: chipVariants(0.4),
            initial: 'hidden',
            whileInView: 'visible',
            viewport: { once: true },
          })}
          className="absolute top-5 right-5 z-20 bg-canvas rounded-[var(--radius-md)]
            shadow-[var(--shadow-md)] px-3 py-2 text-center hidden md:block"
        >
          <p className="type-h4 text-sky-700 leading-none">{FOUNDER.studentsMentored}</p>
          <p className="text-ink-muted leading-tight mt-0.5" style={{ fontSize: '0.7rem' }}>
            aspirants mentored
          </p>
        </Wrap>
      </div>

      {/* Mobile-only chip below image */}
      <div className="mt-4 flex justify-center md:hidden">
        <div className="bg-canvas rounded-[var(--radius-lg)] shadow-[var(--shadow-md)] p-3
          flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-sky-100 flex items-center justify-center shrink-0">
            <Shield size={14} className="text-sky-700" aria-hidden />
          </div>
          <div>
            <p className="type-small font-semibold text-navy-700 leading-tight">Ex-Indian Air Force</p>
            <p className="text-ink-muted leading-tight" style={{ fontSize: '0.7rem' }}>
              Military &amp; commercial flying experience
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FounderBlock({
  imagePosition = 'left',
  body,
  quote,
  link,
  heading = 'Learn from someone who has flown it.',
  credential,
}: FounderBlockProps) {
  const reduced = useReducedMotion() ?? false;

  const imageCol = <FounderImage reduced={reduced} />;
  const textCol = (
    <div className={imagePosition === 'left' ? 'order-1 lg:order-2' : 'order-1'}>
      <Kicker>FOUNDER &amp; DIRECTOR</Kicker>
      <SectionHeading className="mt-3 mb-2 text-balance">
        {heading}
      </SectionHeading>
      <p className="type-small font-semibold text-sky-700 mb-6">
        {credential ?? `${FOUNDER.displayName} · Ex-Indian Air Force`}
      </p>

      <div className="space-y-4 text-ink-muted type-body">
        {body}
      </div>

      {/* Pull quote */}
      <blockquote className="mt-8 pl-5 border-l-4 border-sky-400 relative">
        <Quote size={28} className="text-sky-300 absolute -left-3 -top-2 fill-current" aria-hidden />
        <p className="type-h4 text-navy-700 italic leading-relaxed text-pretty">
          &ldquo;{quote}&rdquo;
        </p>
        <footer className="mt-2 type-small text-ink-muted not-italic">
          {FOUNDER.displayName}
        </footer>
      </blockquote>

      {link && (
        <Link
          href={link.href}
          className="inline-block mt-6 type-small text-sky-700 font-medium hover:text-sky-800 transition-colors"
        >
          {link.label} →
        </Link>
      )}
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
      {imagePosition === 'left' ? (
        <>
          <div className="order-1 lg:col-span-5">{imageCol}</div>
          <div className="order-2 lg:col-span-7">{textCol}</div>
        </>
      ) : (
        <>
          <div className="order-2 lg:order-1 lg:col-span-7">{textCol}</div>
          <div className="order-1 lg:order-2 lg:col-span-5">{imageCol}</div>
        </>
      )}
    </div>
  );
}
