'use client';

import Link from 'next/link';
import { Shield, Quote } from 'lucide-react';
import Kicker from '@/components/ui/Kicker';
import SectionHeading from '@/components/ui/SectionHeading';
import FounderPhoto, { type FounderChip } from '@/components/people/FounderPhoto';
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

const IAF_CHIP: FounderChip = {
  position: 'bottom-left',
  icon: <Shield size={16} className="text-sky-700" aria-hidden />,
  primary: 'Capt/Wg. Cdr (Retd.) Rohit Kadyan',
  secondary: '25+ Years of Military & Commercial Flying Experience',
};

const STUDENTS_CHIP: FounderChip = {
  position: 'top-right',
  variant: 'stat',
  primary: FOUNDER.studentsMentored,
  secondary: 'aspirants mentored',
};

function FounderImage() {
  return (
    <FounderPhoto
      className="lg:mx-0"
      chips={[IAF_CHIP, STUDENTS_CHIP]}
      mobileChip={IAF_CHIP}
    />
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
  const imageCol = <FounderImage />;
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
