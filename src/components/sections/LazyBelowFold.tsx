'use client';

import dynamic from 'next/dynamic';

export const LazyGallerySection = dynamic(
  () => import('@/components/sections/GallerySection'),
  { ssr: false },
);

export const LazyTestimonialsSection = dynamic(
  () => import('@/components/sections/TestimonialsSection'),
  { ssr: false },
);

export const LazyQuizTeaserSection = dynamic(
  () => import('@/components/sections/QuizTeaserSection'),
  { ssr: false },
);

export const LazyFinalCtaSection = dynamic(
  () => import('@/components/sections/FinalCtaSection'),
  { ssr: false },
);

export const LazyInstagramReelsSection = dynamic(
  () => import('@/components/sections/InstagramReelsSection'),
  { ssr: false },
);
