import type { MetadataRoute } from 'next';
import { abs } from '@/lib/schema';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: [] }],
    sitemap: abs('/sitemap.xml'),
  };
}
