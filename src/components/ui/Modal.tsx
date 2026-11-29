'use client';

import { useEffect, useRef, useState } from 'react';
import { useLenis } from '@/components/motion/LenisProvider';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { AnimatePresence, m } from 'framer-motion';
import { cn } from '@/lib/cn';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  className?: string;
  /** 'modal' = centred dialog | 'sheet' = slides up from bottom */
  variant?: 'modal' | 'sheet';
}

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  className,
  variant = 'modal',
}: ModalProps) {
  const [mounted, setMounted] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setMounted(true), []);

  const lenis = useLenis();

  // Lock body scroll
  useEffect(() => {
    if (isOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      lenis.pause();
    } else {
      const scrollY = document.body.style.top;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      if (scrollY) window.scrollTo(0, parseInt(scrollY || '0', 10) * -1);
      lenis.resume();
    }
    return () => {
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
    };
  }, [isOpen, lenis]);

  // Close on Esc
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  // Focus close button on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => closeButtonRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Focus trap
  useEffect(() => {
    if (!isOpen || !dialogRef.current) return;
    const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last?.focus(); }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener('keydown', handleTab);
    return () => document.removeEventListener('keydown', handleTab);
  }, [isOpen]);

  if (!mounted) return null;

  const panelVariants =
    variant === 'sheet'
      ? {
          hidden: { y: '100%', opacity: 0 },
          visible: { y: 0, opacity: 1, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
          exit: { y: '100%', opacity: 0, transition: { duration: 0.25 } },
        }
      : {
          hidden: { scale: 0.95, opacity: 0, y: 12 },
          visible: { scale: 1, opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } },
          exit: { scale: 0.95, opacity: 0, y: 12, transition: { duration: 0.2 } },
        };

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          className={cn(
            'fixed inset-0 z-[200] flex',
            variant === 'modal' ? 'items-center justify-center p-4' : 'items-end',
          )}
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          {/* Backdrop */}
          <m.div
            className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden
          />

          {/* Panel */}
          <m.div
            ref={dialogRef}
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            // Lenis is paused while a modal is open and swallows wheel events;
            // this attribute lets the panel scroll natively so the whole form
            // (including the submit button) is reachable on short screens.
            data-lenis-prevent
            className={cn(
              'relative z-10 bg-canvas w-full overflow-y-auto overscroll-contain',
              variant === 'modal'
                ? 'max-w-lg rounded-[var(--radius-xl)] shadow-[var(--shadow-lg)] max-h-[90dvh]'
                : 'rounded-t-[var(--radius-xl)] shadow-[var(--shadow-lg)] max-h-[92dvh]',
              className
            )}
          >
            {/* Header */}
            {title && (
              <div className="flex items-center justify-between gap-4 px-6 pt-6 pb-4 border-b border-line">
                <h2 className="type-h4 text-navy-700">{title}</h2>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="p-2 rounded-[var(--radius-sm)] text-ink-muted hover:bg-cloud transition-colors duration-150 cursor-pointer"
                >
                  <X size={20} aria-hidden />
                </button>
              </div>
            )}
            {!title && (
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="absolute top-4 right-4 p-2 rounded-[var(--radius-sm)] text-ink-muted hover:bg-cloud transition-colors duration-150 z-10 cursor-pointer"
              >
                <X size={20} aria-hidden />
              </button>
            )}

            <div className={cn(title ? 'p-6' : 'p-6 pt-10')}>{children}</div>
          </m.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
