import type { Metadata } from 'next';
import Link from 'next/link';
import { PlaneTakeoff, ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';

export const metadata: Metadata = {
  title: 'Page Not Found · Future Wings Aviation Academy',
};

const QUICK_LINKS = [
  { label: 'All courses',        href: '/courses' },
  { label: 'How to become a pilot', href: '/how-to-become-a-pilot' },
  { label: 'Fee structure',      href: '/fee-structure' },
  { label: 'Scholarship quiz',   href: '/scholarship-quiz' },
  { label: 'Articles',           href: '/blog' },
  { label: 'Contact us',         href: '/contact' },
];

export default function NotFound() {
  return (
    <section
      className="relative flex min-h-[100dvh] items-center pt-16 overflow-hidden"
      style={{ background: 'var(--grad-sky)' }}
    >
      <Container>
        <div className="mx-auto max-w-2xl py-24 text-center">
          <span
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sky-100 text-sky-700"
            aria-hidden
          >
            <PlaneTakeoff size={28} />
          </span>
          <p className="mt-6 type-kicker text-sky-700">ERROR 404</p>
          <h1 className="mt-3 type-h1 text-navy-700 text-balance">
            This page has flown off course.
          </h1>
          <p className="mt-5 type-body-lg text-ink-muted text-pretty mx-auto max-w-xl">
            The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back on route.
          </p>

          <div className="mt-8 flex flex-col gap-3 justify-center sm:flex-row">
            <Button href="/" size="lg">Back to home</Button>
            <Button href="/courses" variant="outline" size="lg">Explore courses</Button>
          </div>

          {/* Quick links */}
          <div className="mt-14">
            <p className="type-kicker text-ink-muted mb-4">OR JUMP TO</p>
            <ul className="mx-auto flex max-w-xl flex-wrap justify-center gap-2">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1 rounded-full border border-line bg-canvas px-4 py-2 type-small font-medium text-navy-700 hover:border-sky-400 hover:text-sky-700 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500 focus-visible:outline-offset-2"
                  >
                    {link.label}
                    <ArrowRight
                      size={13}
                      aria-hidden
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
