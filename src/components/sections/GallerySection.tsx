'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/page/SectionHeader';
import { cn } from '@/lib/cn';
import Reveal from '@/components/motion/Reveal';

// Real academy photos only. student-05 excluded (airline branding).
const PHOTOS = [
  {
    src: '/images/photos/faculty-02-cabin-trainer-classroom.webp',
    caption: 'Classroom training',
    alt: 'Cabin crew trainer standing in a Future Wings classroom',
    w: 900, h: 1200, pos: 'center 35%',
    tile: 'col-span-2 row-span-2 md:col-span-1 md:row-span-2',
  },
  {
    src: '/images/photos/student-04-cabin-uniform-rooftop.webp',
    caption: 'Cabin crew grooming session',
    alt: 'Future Wings student in cabin crew uniform',
    w: 560, h: 1200, pos: 'center 18%',
    tile: 'row-span-2',
  },
  {
    src: '/images/photos/faculty-01-formal.webp',
    caption: 'Our faculty',
    alt: 'Future Wings faculty member in formal attire',
    w: 674, h: 1200, pos: 'center 8%',
    tile: 'row-span-2',
  },
  {
    src: '/images/photos/student-01-formal.webp',
    caption: 'Interview practice',
    alt: 'Future Wings student in formal attire for interview practice',
    w: 784, h: 1034, pos: 'center 10%',
    tile: '',
  },
  {
    src: '/images/photos/student-02-portrait.webp',
    caption: 'Professional grooming',
    alt: 'Future Wings student portrait in professional attire',
    w: 900, h: 1200, pos: 'center 12%',
    tile: '',
  },
  {
    src: '/images/photos/student-03-portrait.webp',
    caption: 'Our students',
    alt: 'Future Wings student portrait',
    w: 900, h: 1200, pos: 'center 12%',
    tile: 'col-span-2 md:col-span-1',
  },
];

export default function GallerySection() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const close = useCallback(() => setLightbox(null), []);
  const prev = useCallback(() => setLightbox((p) => (p == null ? null : (p - 1 + PHOTOS.length) % PHOTOS.length)), []);
  const next = useCallback(() => setLightbox((p) => (p == null ? null : (p + 1) % PHOTOS.length)), []);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightbox, close, prev, next]);

  return (
    <section className="bg-canvas py-16 md:py-24" aria-label="Gallery">
      <Container>
        <SectionHeader
          align="center"
          kicker="INSIDE FUTURE WINGS"
          title="Real classrooms. Real students. Real progress."
        />

        <Reveal>
        <div className="grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[190px] md:auto-rows-[200px] md:grid-cols-3 md:gap-4 lg:auto-rows-[210px]">
          {PHOTOS.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setLightbox(i)}
              className={cn(
                'group relative cursor-pointer overflow-hidden rounded-[var(--radius-lg)] bg-cloud focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500',
                photo.tile
              )}
              aria-label={`Open photo: ${photo.caption}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                style={{ objectPosition: photo.pos }}
                sizes="(max-width: 768px) 50vw, 33vw"
                loading="lazy"
              />
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 flex items-end p-3 pt-10 md:p-4 md:pt-12"
                style={{ background: 'linear-gradient(to top, rgba(7,20,42,.78), rgba(7,20,42,0))' }}
              >
                <span className="type-small font-medium text-white">{photo.caption}</span>
              </span>
            </button>
          ))}
        </div>
        </Reveal>
      </Container>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-950/95 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Photo ${lightbox + 1} of ${PHOTOS.length}: ${PHOTOS[lightbox].caption}`}
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            className="absolute right-4 top-4 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20"
            aria-label="Close photo"
            autoFocus
          >
            <X size={20} aria-hidden />
          </button>
          <figure className="relative flex h-[78vh] w-full max-w-4xl flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="relative flex-1">
              <Image
                src={PHOTOS[lightbox].src}
                alt={PHOTOS[lightbox].alt}
                fill
                className="object-contain"
                sizes="90vw"
              />
            </div>
            <figcaption className="mt-3 text-center type-small text-navy-200">
              {PHOTOS[lightbox].caption} · {lightbox + 1} / {PHOTOS.length}
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20 md:left-6"
            aria-label="Previous photo"
          >
            <ChevronLeft size={22} aria-hidden />
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20 md:right-6"
            aria-label="Next photo"
          >
            <ChevronRight size={22} aria-hidden />
          </button>
        </div>
      )}
    </section>
  );
}
