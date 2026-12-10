'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plane, Shield, Briefcase, Building2, ArrowRight, Phone } from 'lucide-react';
import Button from '@/components/ui/Button';
import { CONTACT, FOUNDER } from '@/data/site';
import { useEnquiry } from '@/components/enquiry/EnquiryProvider';
import { HeroSequence, HeroSlot } from '@/components/motion/HeroSequence';

const GOAL_OPTIONS = [
  { icon: Plane,     title: 'An airline pilot',    sub: 'Commercial Pilot (CPL)', href: '/courses/commercial-pilot' },
  { icon: Shield,    title: 'An Air Force pilot',  sub: 'CPSS coaching',          href: '/cpss' },
  { icon: Briefcase, title: 'Cabin crew',          sub: '5–6 month programme',    href: '/courses/cabin-crew' },
  { icon: Building2, title: 'Airport ground staff',sub: '4–5 month programme',    href: '/courses/ground-staff' },
];

export default function HeroSection() {
  const { open } = useEnquiry();
  const [allowVideo, setAllowVideo] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const nav = navigator as any;
    const conn = nav.connection || nav.mozConnection || nav.webkitConnection;
    const slow = conn?.saveData || conn?.effectiveType === '2g' || conn?.effectiveType === '3g';
    const desktop = window.matchMedia('(min-width: 768px)').matches;
    setAllowVideo(desktop && !slow);
  }, []);

  return (
    <>
      <section
        className="relative isolate flex min-h-[640px] flex-col justify-center overflow-hidden md:min-h-[88svh]"
        aria-label="Your flight deck starts here"
      >
        {/* Poster (LCP image) — always visible, never animated */}
        <picture>
          <source media="(max-width: 767px)" srcSet="/images/hero/hero-poster-mobile.webp" />
          <img
            src="/images/hero/hero-poster.webp"
            alt=""
            aria-hidden
            fetchPriority="high"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
        </picture>

        {/* Background video, desktop only — slow settle scale */}
        {allowVideo && (
          <video
            className="absolute inset-0 -z-20 h-full w-full object-cover transition-[transform,opacity] duration-[1200ms] ease-out"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/hero/hero-poster.webp"
            aria-hidden
            style={{ transform: 'scale(1)', opacity: 1 }}
          >
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>
        )}

        {/* Overlays */}
        <div aria-hidden className="absolute inset-0 -z-10 hidden md:block" style={{ background: 'var(--grad-photo)' }} />
        <div aria-hidden className="absolute inset-0 -z-10 md:hidden" style={{ background: 'linear-gradient(180deg, rgba(7,20,42,.88) 0%, rgba(7,20,42,.78) 55%, rgba(7,20,42,.62) 100%)' }} />

        <div className="mx-auto w-full max-w-6xl px-5 pb-20 pt-28 md:px-8 md:pb-40 md:pt-36">
          <div className="max-w-2xl">
            {/*
              HeroSequence staggers children on load.
              Rule 5: h1 uses yOnly=true (no opacity animation — always visible).
              All other slots use the default fade+y sequence.
            */}
            <HeroSequence>
              {/* Kicker */}
              <HeroSlot>
                <p className="type-kicker mb-3 text-sky-300">
                  <span className="md:hidden">DEHRADUN · ONLINE &amp; OFFLINE</span>
                  <span className="hidden md:inline">DEHRADUN · INDIA · ONLINE &amp; OFFLINE</span>
                </p>
              </HeroSlot>

              {/* H1 — transform only, no opacity change (LCP rule) */}
              <HeroSlot yOnly>
                <h1 className="type-display mb-5 mt-3 text-white text-balance">
                  Your flight deck starts here.
                </h1>
              </HeroSlot>

              {/* Intro paragraph */}
              <HeroSlot>
                <p className="type-body-lg mb-8 max-w-xl text-navy-100 text-pretty">
                  DGCA ground school, CPSS coaching, cabin crew and airport careers. Mentored by Capt/Wg. Cdr (Retd.) Rohit Kadyan,
                  ex-Indian Air Force.
                </p>
              </HeroSlot>

              {/* CTA buttons */}
              <HeroSlot>
                <div className="mb-7 flex flex-col gap-3 sm:flex-row">
                  <Button variant="primary" size="lg" onClick={() => open()}>
                    Book Free Counselling
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    href={CONTACT.phone1Tel}
                    className="border-white text-white hover:border-white hover:bg-white/10 active:bg-white/20"
                  >
                    <Phone size={18} aria-hidden />
                    Call {CONTACT.phone1}
                  </Button>
                </div>
              </HeroSlot>

              {/* Trust line */}
              <HeroSlot>
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={FOUNDER.image.avatar}
                    alt=""
                    width={36}
                    height={36}
                    className="h-9 w-9 shrink-0 rounded-full bg-sky-100 object-cover object-top ring-2 ring-white/40"
                  />
                  <p className="type-small text-navy-100">
                    600+ aspirants mentored · DGCA-aligned syllabus · Online or in Dehradun
                  </p>
                </div>
              </HeroSlot>
            </HeroSequence>
          </div>
        </div>
      </section>

      {/* Goal selector — rises in with a slight delay after the hero sequence */}
      <div className="hero-selector-wrap relative z-20 -mt-12 px-5 pb-12 md:-mt-24 md:px-8 md:pb-16">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-[var(--radius-xl)] border border-line bg-canvas p-5 shadow-[var(--shadow-lg)] md:p-8">
            <p className="type-kicker mb-4 text-ink-muted md:mb-5">I want to become…</p>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 md:gap-4">
              {GOAL_OPTIONS.map(({ icon: Icon, title, sub, href }) => (
                <Link
                  key={href}
                  href={href}
                  className="group flex min-h-[112px] flex-col gap-3 rounded-[var(--radius-lg)] border border-line p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400 hover:shadow-[var(--shadow-md)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500 md:flex-row md:items-center md:p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sky-100 transition-colors group-hover:bg-sky-200">
                    <Icon size={20} className="text-sky-700" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.95rem] font-semibold leading-snug text-navy-700">{title}</span>
                    <span className="mt-0.5 block text-xs text-ink-muted">{sub}</span>
                  </span>
                  <ArrowRight
                    size={16}
                    className="hidden shrink-0 text-sky-700 transition-transform group-hover:translate-x-1 md:block"
                    aria-hidden
                  />
                </Link>
              ))}
            </div>
            <div className="mt-4 border-t border-line pt-4">
              <Link
                href="/courses"
                className="type-small font-medium text-sky-700 transition-colors hover:text-sky-800"
              >
                Not sure yet? Compare all courses →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
