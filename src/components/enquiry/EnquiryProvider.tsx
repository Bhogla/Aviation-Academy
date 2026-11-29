'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import EnquiryModal from '@/components/forms/EnquiryModal';

interface EnquiryContextValue {
  /** Open the enquiry modal, optionally with a course pre-selected (course id). */
  open: (course?: string) => void;
  close: () => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

/** Owns the site-wide enquiry modal so any component can open it with useEnquiry(). */
export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [course, setCourse] = useState<string | undefined>(undefined);

  const open = useCallback((c?: string) => {
    setCourse(c);
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(() => ({ open, close }), [open, close]);

  return (
    <EnquiryContext.Provider value={value}>
      {children}
      <EnquiryModal isOpen={isOpen} onClose={close} defaultCourse={course} />
    </EnquiryContext.Provider>
  );
}

export function useEnquiry(): EnquiryContextValue {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    // Fallback outside the provider: scroll to an on-page form if there is one.
    return {
      open: () => document.getElementById('enquiry-form')?.scrollIntoView({ behavior: 'smooth' }),
      close: () => {},
    };
  }
  return ctx;
}
