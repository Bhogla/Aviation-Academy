import type { MetadataRoute } from 'next';
import { PUBLISHED_COURSES } from '@/data/courses';
import { BLOG_POSTS } from '@/data/blog';
import { PAGE_LASTMOD } from '@/data/lastmod';
import { abs } from '@/lib/schema';

export const dynamic = 'force-static';

function lastmod(path: string): Date | undefined {
  const iso = PAGE_LASTMOD[path];
  return iso ? new Date(iso) : undefined;
}

/** Published pages only. Excludes /bank-details (noindex) and unpublished courses. */
export default function sitemap(): MetadataRoute.Sitemap {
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
    ...BLOG_POSTS.map((p) => ({
      path: `/blog/${p.slug}`,
      priority: 0.6,
      freq: 'yearly' as const,
      date: p.datePublished,
    })),
    { path: '/privacy', priority: 0.2, freq: 'yearly' },
    { path: '/terms', priority: 0.2, freq: 'yearly' },
  ];

  return pages.map((p) => {
    const blogDate = 'date' in p && (p as { date?: string }).date;
    const modified = blogDate ? new Date(blogDate) : lastmod(p.path);
    return {
      url: abs(p.path),
      ...(modified ? { lastModified: modified } : {}),
      changeFrequency: p.freq,
      priority: p.priority,
    };
  });
}
