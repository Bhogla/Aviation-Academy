'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import { X, Youtube, Facebook, Linkedin } from 'lucide-react';
import Container from '@/components/ui/Container';
import Kicker from '@/components/ui/Kicker';
import { SOCIALS } from '@/data/site';

const INSTAGRAM_PROFILE = SOCIALS.instagram ?? 'https://www.instagram.com/futurewingsaviationacademy/';

const SECONDARY_LINKS = [
  { url: SOCIALS.youtube, icon: Youtube, label: 'Future Wings on YouTube' },
  { url: SOCIALS.facebook, icon: Facebook, label: 'Future Wings on Facebook' },
  { url: SOCIALS.linkedin, icon: Linkedin, label: 'Future Wings on LinkedIn' },
] as const;

const REELS = [
  {
    id: 1,
    title: 'Why choose Future Wings',
    preview: '/videos/reels/reel-1-preview.mp4',
    full: '/videos/reels/reel-1.mp4',
    poster: '/images/reels/reel-1-poster.jpg',
    instagramUrl: 'https://www.instagram.com/futurewingsaviationacademy/reel/Df32C9PvxcL/',
  },
  {
    id: 2,
    title: 'Why Dehradun for your pilot training',
    preview: '/videos/reels/reel-2-preview.mp4',
    full: '/videos/reels/reel-2.mp4',
    poster: '/images/reels/reel-2-poster.jpg',
    instagramUrl: 'https://www.instagram.com/futurewingsaviationacademy/reel/DgHVFB1IqoL/',
  },
  {
    id: 3,
    title: 'Your path after Class 12',
    preview: '/videos/reels/reel-3-preview.mp4',
    full: '/videos/reels/reel-3.mp4',
    poster: '/images/reels/reel-3-poster.jpg',
    instagramUrl: 'https://www.instagram.com/futurewingsaviationacademy/reel/DgwMVm7qfjM/',
  },
  {
    id: 4,
    title: 'No Maths or Physics in Class 12? Still possible',
    preview: '/videos/reels/reel-4-preview.mp4',
    full: '/videos/reels/reel-4.mp4',
    poster: '/images/reels/reel-4-poster.jpg',
    instagramUrl: 'https://www.instagram.com/futurewingsaviationacademy/reel/Df8zYarxIQP/',
  },
] as const;

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-white drop-shadow-lg" aria-hidden>
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function ReelCard({
  reel,
  onOpen,
  reducedMotion,
}: {
  reel: (typeof REELS)[number];
  onOpen: () => void;
  reducedMotion: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const cardRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const video = videoRef.current;
    if (!video) return;

    const isMobile = window.innerWidth < 768;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) {
          if (isMobile) {
            const rect = entry.boundingClientRect;
            const viewportCenter = window.innerHeight / 2;
            const cardCenter = rect.top + rect.height / 2;
            const distance = Math.abs(viewportCenter - cardCenter);
            if (distance < window.innerHeight * 0.4) {
              video.play().catch(() => {});
            } else {
              video.pause();
            }
          } else {
            video.play().catch(() => {});
          }
        } else {
          video.pause();
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(video);

    let scrollHandler: (() => void) | null = null;
    if (isMobile) {
      scrollHandler = () => {
        const rect = video.getBoundingClientRect();
        const viewportCenter = window.innerHeight / 2;
        const cardCenter = rect.top + rect.height / 2;
        const distance = Math.abs(viewportCenter - cardCenter);
        if (distance < window.innerHeight * 0.35) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      };
      const scrollContainer = video.closest('[data-reels-scroll]');
      scrollContainer?.addEventListener('scroll', scrollHandler, { passive: true });
    }

    return () => {
      observer.disconnect();
      if (scrollHandler) {
        const scrollContainer = videoRef.current?.closest('[data-reels-scroll]');
        scrollContainer?.removeEventListener('scroll', scrollHandler);
      }
    };
  }, [reducedMotion]);

  return (
    <div className="shrink-0 snap-center" style={{ width: 'var(--reel-card-w)' }}>
      <button
        ref={cardRef}
        type="button"
        onClick={onOpen}
        data-reel-card={reel.id}
        className="group relative block w-full cursor-pointer overflow-hidden rounded-[var(--radius-lg)] bg-navy-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
        style={{ aspectRatio: '9/16' }}
        aria-label={`Play reel: ${reel.title}`}
      >
        {/* Preview video */}
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          poster={reel.poster}
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src={reel.preview} type="video/mp4" />
        </video>

        {/* Instagram glyph — top-right, stays clear of bottom 25% */}
        <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 backdrop-blur-sm">
          <InstagramIcon className="w-4 h-4 text-white" />
        </span>

        {/* Play affordance — centred, visible on hover/focus, stays in top 75% */}
        <span className="absolute inset-0 bottom-[25%] flex items-center justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-black/50 backdrop-blur-sm">
            <PlayIcon />
          </span>
        </span>
      </button>

      {/* Title below card */}
      <p className="mt-3 type-small font-medium text-navy-700 line-clamp-2">{reel.title}</p>
    </div>
  );
}

function ReelLightbox({
  reel,
  onClose,
}: {
  reel: (typeof REELS)[number];
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
      if (e.key === 'Tab') {
        const focusable = dialog.querySelectorAll<HTMLElement>(
          'button, [href], video[controls]',
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!first || !last) return;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    closeRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      dialog.close();
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-modal="true"
      aria-label={reel.title}
      className="fixed inset-0 z-[200] m-0 flex h-dvh w-dvw max-w-none max-h-none items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-8"
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="relative flex max-h-full w-full max-w-sm flex-col items-center">
        {/* Close button */}
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="absolute -top-12 right-0 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500"
          aria-label="Close"
        >
          <X size={20} aria-hidden />
        </button>

        {/* Video */}
        <video
          ref={videoRef}
          controls
          autoPlay
          playsInline
          className="w-full rounded-[var(--radius-lg)] bg-black"
          style={{ aspectRatio: '9/16', maxHeight: 'calc(100dvh - 10rem)' }}
        >
          <source src={reel.full} type="video/mp4" />
        </video>

        {/* Footer link */}
        <a
          href={reel.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-white/80 hover:text-white transition-colors"
        >
          <InstagramIcon className="w-4 h-4" />
          View on Instagram <span aria-hidden>&rarr;</span>
        </a>
      </div>
    </dialog>
  );
}

export default function InstagramReelsSection() {
  const [lightboxReel, setLightboxReel] = useState<(typeof REELS)[number] | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const originRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const openLightbox = useCallback((reel: (typeof REELS)[number]) => {
    originRef.current = document.querySelector(`[data-reel-card="${reel.id}"]`);
    document.querySelectorAll<HTMLVideoElement>('[data-reel-card] video').forEach((v) => v.pause());
    setLightboxReel(reel);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxReel(null);
    requestAnimationFrame(() => {
      originRef.current?.focus();
      originRef.current = null;
    });
  }, []);

  return (
    <section className="py-16 md:py-24 bg-cloud" aria-label="Instagram reels">
      <Container>
        {/* Header row */}
        <div className="mb-10 md:mb-12 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xl">
            <Kicker>FROM OUR INSTAGRAM</Kicker>
            <h2 className="type-h2 text-navy-700 text-balance">
              Hear it from the people who train you
            </h2>
            <p className="mt-4 type-body text-ink-muted text-pretty">
              Short answers to the questions we get asked most — from our Founder &amp; Director and our team.
            </p>

            {/* Mobile: social links below paragraph */}
            <div className="mt-5 flex items-center gap-3 md:hidden">
              {INSTAGRAM_PROFILE && (
                <a
                  href={INSTAGRAM_PROFILE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-800 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
                >
                  <InstagramIcon className="w-4 h-4" />
                  @futurewingsaviationacademy <span aria-hidden>&rarr;</span>
                </a>
              )}
              {SECONDARY_LINKS.map(({ url, icon: Icon, label }) =>
                url ? (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex items-center justify-center w-11 h-11 rounded-full text-sky-700 hover:text-sky-800 hover:bg-sky-50 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
                  >
                    <Icon size={16} aria-hidden />
                  </a>
                ) : null,
              )}
            </div>
          </div>

          {/* Desktop: right-aligned social group */}
          <div className="hidden md:flex md:flex-col md:items-end md:shrink-0 md:mt-2 md:gap-2">
            <a
              href={INSTAGRAM_PROFILE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:text-sky-800 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
            >
              <InstagramIcon className="w-4 h-4" />
              @futurewingsaviationacademy <span aria-hidden>&rarr;</span>
            </a>
            <div className="flex flex-col items-end gap-1.5">
              <span className="text-xs text-ink-muted">Also follow us</span>
              <div className="flex items-center gap-1">
                {SECONDARY_LINKS.map(({ url, icon: Icon, label }) =>
                  url ? (
                    <a
                      key={label}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex items-center justify-center w-11 h-11 rounded-full text-ink-muted hover:text-sky-700 hover:bg-sky-50 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
                    >
                      <Icon size={16} aria-hidden />
                    </a>
                  ) : null,
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Cards */}
        <div
          data-reels-scroll
          className="scrollbar-none flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 md:pb-0 md:overflow-visible md:grid md:grid-cols-3 xl:grid-cols-4 [--reel-card-w:70vw] md:[--reel-card-w:auto]"
        >
          {REELS.map((reel) => (
            <ReelCard
              key={reel.id}
              reel={reel}
              onOpen={() => openLightbox(reel)}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </Container>

      {/* Lightbox */}
      {lightboxReel && (
        <ReelLightbox reel={lightboxReel} onClose={closeLightbox} />
      )}
    </section>
  );
}
