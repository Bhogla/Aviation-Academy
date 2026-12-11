import type { MetadataRoute } from 'next';
import { PUBLISHED_COURSES } from '@/data/courses';
import { BLOG_POSTS } from '@/data/blog';
import { abs } from '@/lib/schema';

export const dynamic = 'force-static';

/** Published pages only. Excludes /bank-details (noindex)and unpublished courses. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: { path: string; priority: number; freq: 'weekly' | 'monthly' | 'yearly' }[] = [
    { path: '/', priority: 1, freq: 'weekly' },
    { path: '/courses', priority: 0.9, freq: 'monthly' },
    ...PUBLISHED_COURSES.map((c) => ({ path: c.slug, priority: 0.9, freq: 'monthly' as const })),
    { path: '/how-to-become-a-pilot', priority: 0.8, freq: 'monthly' },
    { path: '/fee-structure', priority: 0.8, freq: 'monthly' },
    { path: '/education-loan', priority: 0.6, freq: 'monthly' },
    { path: '/about', priority: 0.7, freq: 'monthly' },
    { path: '/contact', priority: 0.7, freq: 'yearly' },
    { path: '/scholarship-quiz', priority: 0.6, freq: 'monthly' },
    { path: '/blog', priority: 0.6, freq: 'weekly' },
    ...BLOG_POSTS.map((p) => ({ path: `/blog/${p.slug}`, priority: 0.6, freq: 'yearly' as const })),
    { path: '/privacy', priority: 0.2, freq: 'yearly' },
    { path: '/terms', priority: 0.2, freq: 'yearly' },
  ];
  return pages.map((p) => ({ url: abs(p.path), lastModified: now, changeFrequency: p.freq, priority: p.priority }));
}
