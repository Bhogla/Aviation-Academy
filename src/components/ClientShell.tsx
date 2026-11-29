'use client';

import { useEffect } from 'react';
import { LazyMotion, domAnimation, MotionConfig } from 'framer-motion';
import AnnouncementBar from '@/components/layout/AnnouncementBar';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppFloat from '@/components/layout/WhatsAppFloat';
import CallFloat from '@/components/layout/CallFloat';
import { EnquiryProvider, useEnquiry } from '@/components/enquiry/EnquiryProvider';
import { LenisProvider } from '@/components/motion/LenisProvider';
import { captureUtm } from '@/lib/utm';

interface ClientShellProps {
  children: React.ReactNode;
}

function ShellHeader() {
  const { open } = useEnquiry();
  return <Header onEnquiryOpen={() => open()} />;
}

/** Wraps every page. Provides motion config, enquiry modal context and captures UTM params. */
export default function ClientShell({ children }: ClientShellProps) {
  useEffect(() => {
    captureUtm();
  }, []);

  return (
    <LazyMotion features={domAnimation}>
      {/* reducedMotion="user" silences ALL framer-motion animations when the
          OS accessibility setting is on — no per-component useReducedMotion needed. */}
      <MotionConfig reducedMotion="user">
        <LenisProvider>
          <EnquiryProvider>
            <AnnouncementBar />
            <ShellHeader />

            <main id="main" tabIndex={-1}>
              {children}
            </main>

            <Footer />
            <WhatsAppFloat />
            <CallFloat />
          </EnquiryProvider>
        </LenisProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
