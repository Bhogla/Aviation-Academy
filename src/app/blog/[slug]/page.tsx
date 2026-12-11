import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Clock, Lightbulb } from 'lucide-react';
import Container from '@/components/ui/Container';
import Kicker from '@/components/ui/Kicker';
import Button from '@/components/ui/Button';
import Breadcrumbs from '@/components/page/Breadcrumbs';
import JsonLd from '@/components/page/JsonLd';
import PostCover from '@/components/blog/PostCover';
import EnquiryButton from '@/components/enquiry/EnquiryButton';
import CTABand from '@/components/layout/CTABand';
import { BLOG_POSTS, getPost, formatDate } from '@/data/blog';
import { FOUNDER } from '@/data/site';
import { abs, SITE_URL } from '@/lib/schema';

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = abs(`/blog/${post.slug}`);
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: { type: 'article', publishedTime: post.datePublished, images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Future Wings Aviation Academy, Dehradun' }] },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const { Body } = post;
  const others = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.datePublished,
    dateModified: post.datePublished,
    mainEntityOfPage: abs(`/blog/${post.slug}`),
    keywords: post.keyword,
    author: { '@type': 'Organization', name: post.author, url: SITE_URL },
    publisher: { '@id': `${SITE_URL}/#organization` },
    image: abs('/og-image.jpg'),
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <section className="relative isolate pb-12 pt-24 md:pb-16 md:pt-32" style={{ background: 'var(--grad-sky)' }}>
        <Container>
          <div className="max-w-3xl">
          <Breadcrumbs
            items={[
              { name: 'Blog', href: '/blog' },
              { name: post.title, href: `/blog/${post.slug}` },
            ]}
          />
          <Kicker>{post.category.toUpperCase()}</Kicker>
          <h1 className="type-h1 text-navy-700 text-balance">{post.title}</h1>
          <p className="mt-5 type-body-lg text-ink-muted text-pretty">{post.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 type-small text-ink-muted">
            <span className="font-medium text-navy-700">{post.author}</span>
            <span>{formatDate(post.datePublished)}</span>
            <span className="inline-flex items-center gap-1.5"><Clock size={14} aria-hidden /> {post.readingTime}</span>
          </div>
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16">
            <article className="min-w-0 max-w-[72ch]">
              <div className="mb-10 flex gap-4 rounded-[var(--radius-lg)] border-l-4 border-sky-700 bg-sky-50 p-5 md:p-6">
                <Lightbulb size={22} className="mt-0.5 shrink-0 text-sky-700" aria-hidden />
                <div>
                  <p className="type-kicker text-sky-700">THE SHORT ANSWER</p>
                  <p className="mt-1 type-body text-navy-700 text-pretty">{post.summary}</p>
                </div>
              </div>
              {post.pillarLink && (
                <div className="mb-10 flex items-center gap-3 rounded-[var(--radius-lg)] border border-line bg-cloud px-5 py-4">
                  <ArrowRight size={16} className="shrink-0 text-sky-700" aria-hidden />
                  <p className="type-small text-ink-muted">
                    This article is part of our complete guide:{' '}
                    <Link href={post.pillarLink.href} className="font-semibold text-sky-700 hover:underline">
                      {post.pillarLink.label}
                    </Link>
                  </p>
                </div>
              )}
              <div className="prose-fw">
                <Body />
              </div>

              <div className="mt-12 rounded-[var(--radius-xl)] p-6 text-white sm:p-8" style={{ background: 'var(--grad-altitude)' }}>
                <p className="font-display text-xl font-semibold text-white text-balance">{post.cta.text}</p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <EnquiryButton size="md" />
                  <Button
                    href={post.cta.href}
                    variant="outline"
                    className="border-white text-white hover:border-white hover:bg-white/10"
                  >
                    {post.cta.label}
                  </Button>
                </div>
              </div>

              <Link href="/blog" className="mt-10 inline-flex items-center gap-1.5 font-semibold text-sky-700 hover:underline">
                <ArrowLeft size={16} aria-hidden /> All articles
              </Link>
            </article>

            <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-[var(--radius-lg)] border border-line bg-canvas p-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={FOUNDER.image.avatar} alt={FOUNDER.displayName} width={48} height={48} loading="lazy" className="h-12 w-12 rounded-full bg-sky-100 object-cover object-top" />
                <p className="mt-3 type-small text-ink-muted text-pretty">
                  Reviewed by the Future Wings team, led by <strong className="text-navy-700">{FOUNDER.displayName}</strong>, ex-Indian Air Force.
                </p>
              </div>
              <div>
                <p className="type-kicker mb-3 text-sky-700">KEEP READING</p>
                <ul className="space-y-3">
                  {others.map((o) => (
                    <li key={o.slug}>
                      <Link href={`/blog/${o.slug}`} className="group block overflow-hidden rounded-[var(--radius-lg)] border border-line bg-canvas hover:border-sky-300">
                        <PostCover post={o} className="aspect-[16/6]" />
                        <span className="flex items-start gap-2 p-4 text-sm font-semibold leading-snug text-navy-700 group-hover:text-sky-700">
                          {o.title}
                          <ArrowRight size={14} className="mt-0.5 shrink-0" aria-hidden />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <CTABand />
    </>
  );
}
