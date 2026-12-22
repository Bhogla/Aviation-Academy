'use client';

import Link from 'next/link';
import { FOUNDER } from '@/data/site';
import Reveal from '@/components/motion/Reveal';

const img = FOUNDER.imageLandscape;

export default function FounderSection() {
  return (
    <section
      className="relative overflow-hidden bg-navy-50"
      aria-label="Meet the founder"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* ── Image column ─────────────────────────────────────── */}
        <Reveal
          variant="fade"
          className="relative lg:col-span-7 xl:col-span-7"
        >
          <div className="aspect-[4/3] lg:aspect-auto lg:absolute lg:inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={img.src}
              srcSet={img.srcSet}
              sizes="(min-width:1024px) 58vw, 100vw"
              width={img.width}
              height={img.height}
              alt={img.alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover lg:rounded-r-[var(--radius-xl)]"
            />
          </div>
        </Reveal>

        {/* ── Text column ──────────────────────────────────────── */}
        <div className="lg:col-span-5 xl:col-span-5 flex items-center">
          <Reveal
            variant="fade-up"
            delay={0.1}
            className="w-full px-5 py-12 md:px-8 md:py-16 lg:py-20 lg:pl-12 lg:pr-8 xl:pl-16"
          >
            {/* Amber accent rule */}
            <div
              className="mb-4 h-1 w-10 rounded-full bg-amber-400"
              aria-hidden
            />

            <p className="type-small font-semibold uppercase tracking-widest text-sky-700">
              Founder &amp; Director
            </p>

            <h2 className="mt-3 type-h2 text-navy-700 text-balance">
              {FOUNDER.displayName}
            </h2>

            {/* Pull quote */}
            <blockquote className="mt-6">
              <p className="text-lg md:text-xl font-medium leading-relaxed text-navy-700 italic text-pretty">
                &ldquo;A syllabus can teach procedure; only mentorship builds
                character.&rdquo;
              </p>
            </blockquote>

            <p className="mt-6 type-body text-ink-muted">
              25+ years of military and commercial flying experience.
            </p>

            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-1 type-small font-semibold text-amber-800 hover:text-navy-700 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
            >
              Read our story <span aria-hidden>&rarr;</span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
