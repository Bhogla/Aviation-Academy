import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import Container from '@/components/ui/Container';
import PageHero from '@/components/page/PageHero';
import PostCover from '@/components/blog/PostCover';
import CTABand from '@/components/layout/CTABand';
import { BLOG_POSTS, formatDate } from '@/data/blog';
import { abs } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Aviation Career Blog | Pilot Training Guides',
  description:
    'Plain-language guides on pilot training in India: DGCA ground school, Class 1 and Class 2 medicals, CPSS preparation and more.',
  alternates: { canonical: abs('/blog') },
  openGraph: { url: abs('/blog'), title: 'Future Wings blog' },
};

export default function BlogIndexPage() {
  const [featured, ...rest] = BLOG_POSTS;
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Blog', href: '/blog' }]}
        kicker="THE FUTURE WINGS BLOG"
        title="Straight answers for future pilots."
        intro="Guides written by our team to help students and parents make better decisions. No hype, no half-truths."
      />

      <section className="py-16 md:py-24">
        <Container>
          {/* featured */}
          <Link
            href={`/blog/${featured.slug}`}
            className="group grid overflow-hidden rounded-[var(--radius-xl)] border border-line bg-canvas shadow-[var(--shadow-sm)] transition-all hover:border-sky-300 hover:shadow-[var(--shadow-md)] md:grid-cols-[1fr_1.1fr]"
          >
            <PostCover post={featured} large className="aspect-[16/9] md:aspect-auto md:min-h-[320px]" />
            <div className="flex flex-col justify-center p-6 sm:p-10">
              <p className="type-kicker text-sky-700">FEATURED · {featured.category.toUpperCase()}</p>
              <h2 className="mt-3 type-h2 text-navy-700 text-balance group-hover:text-sky-700">{featured.title}</h2>
              <p className="mt-4 type-body text-ink-muted text-pretty">{featured.description}</p>
              <p className="mt-6 flex items-center gap-4 type-small text-ink-muted">
                <span className="inline-flex items-center gap-1.5"><Clock size={14} aria-hidden /> {featured.readingTime}</span>
                <span>{formatDate(featured.datePublished)}</span>
              </p>
              <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-sky-700">
                Read the guide <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
              </span>
            </div>
          </Link>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {rest.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-line bg-canvas transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-[var(--shadow-md)]"
              >
                <PostCover post={p} className="aspect-[16/7]" />
                <div className="flex flex-1 flex-col p-6">
                  <p className="type-kicker text-sky-700">{p.category.toUpperCase()}</p>
                  <h2 className="mt-2 type-h3 text-navy-700 text-balance group-hover:text-sky-700">{p.title}</h2>
                  <p className="mt-3 flex-1 type-small text-ink-muted text-pretty">{p.description}</p>
                  <p className="mt-5 flex items-center gap-4 text-xs text-ink-muted">
                    <span className="inline-flex items-center gap-1.5"><Clock size={13} aria-hidden /> {p.readingTime}</span>
                    <span>{formatDate(p.datePublished)}</span>
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CTABand />
    </>
  );
}
