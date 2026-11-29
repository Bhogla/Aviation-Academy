'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';

interface LenisApi {
  /** Smoothly scroll to a target. Pass a CSS selector, element or absolute Y. */
  scrollTo: (target: string | HTMLElement | number, opts?: { offset?: number }) => void;
  /** Pause momentum / wheel listening (for modal and menu scroll locks). */
  pause: () => void;
  /** Resume momentum / wheel listening. */
  resume: () => void;
  /** True when Lenis is active (not reduced-motion, not disabled). */
  active: boolean;
}

const NOOP_API: LenisApi = {
  scrollTo: (target, opts) => {
    const offset = opts?.offset ?? 0;
    if (typeof target === 'number') {
      window.scrollTo({ top: target + offset, behavior: 'smooth' });
      return;
    }
    const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: 'smooth' });
  },
  pause: () => {},
  resume: () => {},
  active: false,
};

const LenisContext = createContext<LenisApi>(NOOP_API);

/** Header height offset for anchor-link navigation. */
const HEADER_OFFSET = -96;

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.12,
      smoothWheel: true,
      wheelMultiplier: 0.9, // one notch travels a shorter, steadier distance
      syncTouch: false, // native touch scroll on mobile
    });
    lenisRef.current = lenis;
    setActive(true);

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    // Hand anchor-link clicks to Lenis so #fees / #enquire land with header offset
    const onAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || !href.startsWith('#') || href === '#') return;
      const el = document.querySelector<HTMLElement>(href);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: HEADER_OFFSET });
      // Keep URL hash so existing behaviour matches
      history.pushState(null, '', href);
    };
    document.addEventListener('click', onAnchorClick);

    return () => {
      document.removeEventListener('click', onAnchorClick);
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback<LenisApi['scrollTo']>((target, opts) => {
    const lenis = lenisRef.current;
    if (!lenis) {
      NOOP_API.scrollTo(target, opts);
      return;
    }
    lenis.scrollTo(target, { offset: opts?.offset });
  }, []);

  const pause = useCallback(() => lenisRef.current?.stop(), []);
  const resume = useCallback(() => lenisRef.current?.start(), []);

  return (
    <LenisContext.Provider value={{ scrollTo, pause, resume, active }}>
      {children}
    </LenisContext.Provider>
  );
}

export function useLenis(): LenisApi {
  return useContext(LenisContext);
}
