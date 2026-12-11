'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, ChevronDown, Plane, PlaneTakeoff, Shield, Users, Luggage, Brain, type LucideIcon } from 'lucide-react';
import { m, AnimatePresence } from 'framer-motion';
import { PUBLISHED_COURSES } from '@/data/courses';
import Button from '@/components/ui/Button';
import MobileMenu from '@/components/layout/MobileMenu';
import { cn } from '@/lib/cn';

interface HeaderProps {
  onEnquiryOpen: () => void;
}

const FEE_LINKS = [
  { label: 'Fee Structure', href: '/fee-structure' },
  { label: 'Education Loan', href: '/education-loan' },
  { label: 'Bank Details', href: '/bank-details' },
];

/** Icon + accent colour per course, for the nav dropdown. */
const COURSE_ICON: Record<string, { Icon: LucideIcon; tint: string }> = {
  cpl:            { Icon: Plane,        tint: 'bg-sky-100 text-sky-700' },
  a320:           { Icon: PlaneTakeoff, tint: 'bg-sky-100 text-sky-800' },
  cpss:           { Icon: Shield,       tint: 'bg-navy-100 text-navy-700' },
  'cabin-crew':   { Icon: Users,        tint: 'bg-amber-100 text-amber-800' },
  'ground-staff': { Icon: Luggage,      tint: 'bg-sky-100 text-sky-700' },
  adapt:          { Icon: Brain,        tint: 'bg-sky-100 text-sky-700' },
  cadet:          { Icon: PlaneTakeoff, tint: 'bg-sky-100 text-sky-800' },
};

function NavDropdown({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) close();
    };
    const escHandler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { close(); triggerRef.current?.focus(); }
    };
    document.addEventListener('mousedown', handler);
    document.addEventListener('keydown', escHandler);
    return () => {
      document.removeEventListener('mousedown', handler);
      document.removeEventListener('keydown', escHandler);
    };
  }, [open, close]);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen((v) => !v); }
        }}
        className="flex items-center gap-1 text-sm font-medium text-ink hover:text-sky-700 transition-colors duration-200 h-full px-1 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500 focus-visible:outline-offset-2 rounded-sm"
      >
        {label}
        <ChevronDown
          size={14}
          aria-hidden
          className={cn('transition-transform duration-200', open && 'rotate-180')}
        />
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-full left-0 mt-2 min-w-[280px] bg-canvas rounded-[var(--radius-lg)] shadow-[var(--shadow-lg)] border border-line py-2 z-50"
            role="menu"
          >
            {children}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Header({ onEnquiryOpen }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 8);
    handler();
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 inset-x-0 z-50 h-16 bg-canvas transition-all duration-300',
          scrolled ? 'shadow-[var(--shadow-sm)] border-b border-line' : ''
        )}
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8 h-full flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="shrink-0 flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500 focus-visible:rounded-sm"
            aria-label="Future Wings Aviation Academy – home"
          >
            <Image
              src="/images/logo/logo-320.webp"
              alt="Future Wings Aviation Academy"
              width={160}
              height={48}
              className="h-12 w-auto md:h-12 object-contain"
              sizes="(max-width: 768px) 120px, 160px"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-5 h-full flex-1 justify-center">
            {[
              { label: 'Home', href: '/' },
              { label: 'About', href: '/about' },
            ].map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  'text-sm font-medium transition-colors duration-200 px-1',
                  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500 focus-visible:rounded-sm',
                  pathname === href
                    ? 'text-sky-700 underline underline-offset-4 decoration-2 decoration-sky-700'
                    : 'text-ink hover:text-sky-700'
                )}
              >
                {label}
              </Link>
            ))}

            {/* Courses dropdown */}
            <NavDropdown label="Courses">
              {PUBLISHED_COURSES.map((course) => {
                const { Icon, tint } = COURSE_ICON[course.id] ?? COURSE_ICON.cpl;
                return (
                  <Link
                    key={course.id}
                    href={course.slug}
                    role="menuitem"
                    className="flex items-center gap-3 px-4 py-3 hover:bg-sky-50 transition-colors cursor-pointer"
                  >
                    {course.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={course.image.thumb}
                        alt=""
                        width={40}
                        height={40}
                        loading="lazy"
                        className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-line"
                      />
                    ) : (
                      <span
                        className={cn(
                          'flex h-10 w-10 shrink-0 items-center justify-center rounded-full',
                          tint
                        )}
                        aria-hidden
                      >
                        <Icon size={18} />
                      </span>
                    )}
                    <span>
                      <span className="block text-sm font-semibold text-navy-700">{course.shortTitle}</span>
                      <span className="type-small text-ink-muted mt-0.5">{course.tagline}</span>
                    </span>
                  </Link>
                );
              })}
              <div className="border-t border-line mt-1 pt-1">
                <Link
                  href="/courses"
                  role="menuitem"
                  className="flex items-center px-4 py-2.5 text-sm font-medium text-sky-700 hover:bg-sky-50 transition-colors"
                >
                  Compare all courses →
                </Link>
              </div>
            </NavDropdown>

            <Link
              href="/how-to-become-a-pilot"
              className={cn(
                'text-sm font-medium transition-colors duration-200 px-1',
                'focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500 focus-visible:rounded-sm',
                pathname === '/how-to-become-a-pilot'
                  ? 'text-sky-700 underline underline-offset-4 decoration-2 decoration-sky-700'
                  : 'text-ink hover:text-sky-700'
              )}
            >
              How to Become a Pilot
            </Link>

            <Link
              href="/blog"
              className={cn(
                'text-sm font-medium transition-colors duration-200 px-1',
                'focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500 focus-visible:rounded-sm',
                pathname?.startsWith('/blog')
                  ? 'text-sky-700 underline underline-offset-4 decoration-2 decoration-sky-700'
                  : 'text-ink hover:text-sky-700'
              )}
            >
              Blog
            </Link>

            {/* Fees dropdown */}
            <NavDropdown label="Fees">
              {FEE_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  role="menuitem"
                  className="block px-4 py-3 text-sm font-medium text-navy-700 hover:bg-sky-50 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </NavDropdown>

            <Link
              href="/contact"
              className={cn(
                'text-sm font-medium transition-colors duration-200 px-1',
                'focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500 focus-visible:rounded-sm',
                pathname === '/contact'
                  ? 'text-sky-700 underline underline-offset-4 decoration-2 decoration-sky-700'
                  : 'text-ink hover:text-sky-700'
              )}
            >
              Contact
            </Link>
          </nav>

          {/* CTA buttons + hamburger */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Apply CPSS — 1280px+ only */}
            <div className="hidden xl:block">
              <Button variant="outline" size="sm" href="/cpss">
                Apply CPSS
              </Button>
            </div>
            {/* Book Free Counselling — 1024px+ only */}
            <div className="hidden lg:block">
              <Button
                variant="primary"
                size="sm"
                id="enquiry-form-trigger"
                onClick={onEnquiryOpen}
              >
                Book Free Counselling
              </Button>
            </div>
            {/* Hamburger — below 1024px only */}
            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-[var(--radius-sm)] text-ink hover:bg-sky-50 transition-colors duration-150 cursor-pointer"
            >
              <Menu size={24} aria-hidden />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={closeMobile}
        onEnquiryOpen={onEnquiryOpen}
      />
    </>
  );
}
