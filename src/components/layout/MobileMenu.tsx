'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { X, Plane, Phone, MessageCircle } from 'lucide-react';
import { AnimatePresence, m } from 'framer-motion';
import { CONTACT, WA_MESSAGES } from '@/data/site';
import { PUBLISHED_COURSES } from '@/data/courses';
import { waLink } from '@/lib/whatsapp';
import Button from '@/components/ui/Button';
import { useLenis } from '@/components/motion/LenisProvider';
import { cn } from '@/lib/cn';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onEnquiryOpen: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'All Courses', href: '/courses' },
  { label: 'How to Become a Pilot', href: '/how-to-become-a-pilot' },
  { label: 'Blog', href: '/blog' },
  { label: 'Fee Structure', href: '/fee-structure' },
  { label: 'Education Loan', href: '/education-loan' },
  { label: 'Bank Details', href: '/bank-details' },
  { label: 'Scholarship Quiz', href: '/scholarship-quiz' },
  { label: 'Contact', href: '/contact' },
];

const FOCUSABLE_SELECTORS =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function MobileMenu({ isOpen, onClose, onEnquiryOpen }: MobileMenuProps) {
  const pathname = usePathname();
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Store the latest callbacks in refs so effects don't re-run when they change identity
  const onCloseRef = useRef(onClose);
  const prevPathnameRef = useRef(pathname);
  const prevOverflowRef = useRef('');
  const wasOpenRef = useRef(false);

  onCloseRef.current = onClose;

  // Close on route change only — not when onClose identity changes
  useEffect(() => {
    if (pathname !== prevPathnameRef.current) {
      prevPathnameRef.current = pathname;
      onCloseRef.current();
    }
  }, [pathname]);

  // Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen]);

  // Tab focus trap
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTORS)
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last.focus(); }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen]);

  const lenis = useLenis();

  // Scroll lock + focus management
  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      prevOverflowRef.current = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      lenis.pause();
      // Move focus into the menu after the animation starts
      setTimeout(() => closeRef.current?.focus(), 50);
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      // Restore the overflow that was set before we locked it
      document.body.style.overflow = prevOverflowRef.current;
      lenis.resume();
      // Return focus to the hamburger button
      const trigger = document.querySelector<HTMLElement>('[aria-controls="mobile-menu"]');
      trigger?.focus();
    }
    return () => {
      document.body.style.overflow = prevOverflowRef.current;
    };
  }, [isOpen, lenis]);

  return (
    <AnimatePresence>
      {isOpen && (
        <m.div
          ref={dialogRef}
          initial={{ opacity: 0, x: '100%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: '100%' }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-canvas flex flex-col"
          role="dialog"
          id="mobile-menu"
          aria-modal="true"
          aria-label="Navigation menu"
          style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        >
          {/* Top bar */}
          <div className="flex items-center justify-between px-5 h-16 border-b border-line shrink-0">
            <span className="font-semibold text-navy-700 text-base">Future Wings</span>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="p-2 rounded-[var(--radius-sm)] text-ink-muted hover:bg-sky-50 hover:text-navy-700 transition-colors cursor-pointer"
            >
              <X size={24} aria-hidden />
            </button>
          </div>

          {/* Navigation */}
          <nav aria-label="Mobile navigation" className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-6" data-lenis-prevent style={{ WebkitOverflowScrolling: 'touch' }}>
            {/* Courses section */}
            <div className="mb-4">
              <p className="type-kicker text-sky-700 mb-3 px-3">Courses</p>
              <ul className="space-y-0.5">
                {PUBLISHED_COURSES.map((course) => (
                  <li key={course.id}>
                    <Link
                      href={course.slug}
                      className={cn(
                        'flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-md)]',
                        'text-navy-700 font-medium transition-colors duration-150',
                        'hover:bg-sky-50 min-h-[48px]',
                        pathname === course.slug && 'bg-sky-50 text-sky-700'
                      )}
                    >
                      {course.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={course.image.thumb}
                          alt=""
                          width={36}
                          height={36}
                          loading="lazy"
                          className="h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-line"
                        />
                      ) : (
                        <span
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-700"
                          aria-hidden
                        >
                          <Plane size={16} />
                        </span>
                      )}
                      {course.shortTitle}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/courses"
                    className="flex items-center gap-3 px-3 py-3.5 rounded-[var(--radius-md)] text-sky-700 font-medium hover:bg-sky-50 transition-colors min-h-[48px]"
                  >
                    Compare all courses
                  </Link>
                </li>
              </ul>
            </div>

            {/* Other links */}
            <ul className="space-y-0.5 mt-2 border-t border-line pt-4">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      'flex items-center px-3 py-3.5 rounded-[var(--radius-md)]',
                      'text-navy-700 font-medium transition-colors duration-150',
                      'hover:bg-sky-50 min-h-[48px]',
                      pathname === link.href && 'bg-sky-50 text-sky-700'
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Pinned bottom actions */}
          <div className="px-5 py-4 border-t border-line space-y-3 shrink-0">
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              id="mobile-enquiry-trigger"
              onClick={() => { onClose(); onEnquiryOpen(); }}
            >
              Book Free Counselling
            </Button>
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="secondary"
                size="md"
                href={CONTACT.phone1Tel}
                className="w-full"
                aria-label="Call Future Wings"
              >
                <Phone size={16} aria-hidden /> Call
              </Button>
              <Button
                variant="whatsapp"
                size="md"
                href={waLink(CONTACT.whatsappNumber, WA_MESSAGES.default)}
                external
                className="w-full"
                aria-label="Chat with Future Wings on WhatsApp"
              >
                <MessageCircle size={16} aria-hidden /> WhatsApp
              </Button>
            </div>
            <p className="text-center type-small text-ink-muted">{CONTACT.hoursShort}</p>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
