'use client';

import { useCallback, useEffect, useRef } from 'react';

type FrameImage = HTMLImageElement | ImageBitmap;

/**
 * Loads an image sequence progressively and draws the nearest loaded frame
 * to a canvas with "object-fit: cover" behaviour.
 *
 * Behaviour notes
 * ────────────────
 * • Loading runs in two phases, both LOW priority:
 *     Phase 1 (after page `load` + idle): frame 1, then every 8th frame.
 *     Phase 2 (automatically, right after phase 1): every 4th → 2nd → 1st frame.
 *   On Save-Data / 2G we stop after phase 1.
 * • Load order within phase 2 is "nearest to the visible frame first, biased in
 *   the scroll direction". The queue is re-sorted at most every 150 ms.
 * • Drawing blends the two nearest frames by scroll position for continuous
 *   motion. Blend is skipped when t is near 0 or 1 to save a draw.
 * • Smoothing mode:
 *     passthrough=true    → frame index follows scroll directly (Lenis already
 *                           smooths the page; a second filter makes it floaty).
 *     passthrough=false   → light exponential damping (18/s) for touch devices.
 * • Canvas backing-store size is capped at the frame's real resolution × 1.1
 *   so a 1440px screen draws at ~1× instead of 2×, no visible loss on 1280px
 *   source frames.
 */
export function useFrameSequence({
  count,
  url,
  focusX = 0.5,
  frameWidth,
  frameHeight,
  passthrough = false,
  enabled = true,
  onFirstFrame,
}: {
  count: number;
  url: (n: number) => string;
  /** 0 = keep the left edge, 1 = right edge, when cropping. */
  focusX?: number;
  /** Source frame pixel dimensions, used to size the canvas backing store. */
  frameWidth: number;
  frameHeight: number;
  /** true = draw the scroll position directly (no second-stage smoothing). */
  passthrough?: boolean;
  /** When false, nothing loads (e.g. before we know which frame set to use). */
  enabled?: boolean;
  onFirstFrame?: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const images = useRef<(FrameImage | null)[]>([]);

  // Smoothing state
  const current = useRef(0);      // smoothed float index
  const target = useRef(0);       // target float index (from scroll)
  const lastTarget = useRef(0);   // for direction inference
  const direction = useRef(1);    // +1 forward, -1 backward
  const raf = useRef<number | null>(null);
  const lastTs = useRef<number | null>(null);
  const lastDrawnI = useRef(-1);
  const lastDrawnT = useRef(-1);

  // Config kept in refs so effects don't re-subscribe
  const focus = useRef(focusX);
  focus.current = focusX;
  const passthroughRef = useRef(passthrough);
  passthroughRef.current = passthrough;

  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const pumpRef = useRef<(() => void) | null>(null);

  /** Return the nearest already-loaded frame to index i (searches outward). */
  const nearestLoaded = (i: number): FrameImage | null => {
    const imgs = images.current;
    if (imgs[i]) return imgs[i]!;
    for (let d = 1; d < count; d++) {
      if (i - d >= 0 && imgs[i - d]) return imgs[i - d]!;
      if (i + d < count && imgs[i + d]) return imgs[i + d]!;
    }
    return null;
  };

  const sizeOf = (img: FrameImage) =>
    img instanceof HTMLImageElement
      ? { w: img.naturalWidth, h: img.naturalHeight }
      : { w: img.width, h: img.height };

  const paint = useCallback(
    (img: FrameImage, ctx: CanvasRenderingContext2D, cw: number, ch: number) => {
      const { w: iw, h: ih } = sizeOf(img);
      // A closed ImageBitmap (frame set switched) reports 0×0. Never draw it.
      if (!iw || !ih) return;
      const scale = Math.max(cw / iw, ch / ih);
      const w = iw * scale;
      const h = ih * scale;
      const x = (cw - w) * focus.current;
      const y = (ch - h) / 2;
      try {
        ctx.drawImage(img as CanvasImageSource, x, y, w, h);
      } catch {
        // Drawing must never take the page down (e.g. a frame released mid-resize).
      }
    },
    []
  );

  /**
   * Draw the frame for a float position. Blends the two neighbouring frames
   * except when the blend amount is nearly 0 or 1, or when nothing has changed.
   */
  const draw = useCallback(
    (position: number, force = false) => {
      const canvas = canvasRef.current;
      const ctx = ctxRef.current;
      if (!canvas || !ctx) return;

      const i0 = Math.floor(position);
      const i1 = Math.min(count - 1, i0 + 1);
      let t = position - i0;
      // Skip the blend draw at the ends of a step.
      const blendEnabled = t > 0.04 && t < 0.96;
      if (!blendEnabled) {
        // Snap to the nearest whole frame.
        const nearest = t < 0.5 ? i0 : i1;
        if (!force && lastDrawnI.current === nearest && lastDrawnT.current === -1) return;
        const img = images.current[nearest] ?? nearestLoaded(nearest);
        if (!img) return;
        ctx.globalAlpha = 1;
        paint(img, ctx, canvas.width, canvas.height);
        lastDrawnI.current = nearest;
        lastDrawnT.current = -1;
        return;
      }

      // Quantize t to 0.02 so tiny changes don't trigger redraws.
      t = Math.round(t * 50) / 50;
      if (!force && lastDrawnI.current === i0 && lastDrawnT.current === t) return;

      const a = images.current[i0] ?? nearestLoaded(i0);
      if (!a) return;
      const b = images.current[i1] ?? null;

      ctx.globalAlpha = 1;
      paint(a, ctx, canvas.width, canvas.height);
      if (b && b !== a) {
        ctx.globalAlpha = t;
        paint(b, ctx, canvas.width, canvas.height);
        ctx.globalAlpha = 1;
      }

      lastDrawnI.current = i0;
      lastDrawnT.current = t;
    },
    [count, paint]
  );

  // ── Keep the same scene when the frame set changes (desktop 191 ↔ phone 96) ──
  const prevCount = useRef(count);
  useEffect(() => {
    const prev = prevCount.current;
    if (prev !== count && prev > 1 && count > 1) {
      const ratio = (count - 1) / (prev - 1);
      current.current = Math.min(count - 1, current.current * ratio);
      target.current = Math.min(count - 1, target.current * ratio);
      lastDrawnI.current = -1;
      lastDrawnT.current = -1;
    }
    prevCount.current = count;
  }, [count]);

  // ── Canvas setup + resize observer ─────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false }) as CanvasRenderingContext2D | null;
    if (!ctx) return;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'medium';
    ctxRef.current = ctx;

    const resize = () => {
      const { clientWidth, clientHeight } = canvas;
      if (clientWidth === 0 || clientHeight === 0) return;
      const dpr = window.devicePixelRatio || 1;
      // Cap backing store at frame-native resolution × 1.1 — no gain in going higher.
      const needed = Math.max(frameWidth / clientWidth, frameHeight / clientHeight) * 1.1;
      const scale = Math.max(1, Math.min(dpr, needed));
      canvas.width = Math.round(clientWidth * scale);
      canvas.height = Math.round(clientHeight * scale);
      // Re-apply smoothing after resize (resets ctx state in some browsers).
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'medium';
      lastDrawnI.current = -1;
      lastDrawnT.current = -1;
      draw(current.current, true);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [draw, frameWidth, frameHeight]);

  // ── Progressive loader ─────────────────────────────────────────────────
  useEffect(() => {
    if (!enabled || count < 1) return;
    let cancelled = false;
    images.current = new Array(count).fill(null);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const conn = (navigator as any).connection;
    const lite = !!conn && (conn.saveData || /2g/.test(conn.effectiveType ?? ''));

    const hasBitmap = typeof createImageBitmap === 'function';
    const fetchLow = (u: string) =>
      // `priority` is a hint supported by Chromium; other browsers ignore it.
      fetch(u, { priority: 'low' } as RequestInit);

    const loadViaImg = (i: number) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (img as any).fetchPriority = 'low';
        img.src = url(i + 1);
        const done = () => {
          if (!cancelled) images.current[i] = img;
          resolve();
        };
        img.onload = () => (img.decode ? img.decode().then(done, done) : done());
        img.onerror = () => resolve();
      });

    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

    // Frames can time out on slow connections. Try up to 3 times with a short
    // back-off, then fall back to <img>. A missing frame never breaks the hero:
    // the nearest loaded frame is shown instead.
    const loadViaBitmap = async (i: number) => {
      for (let attempt = 0; attempt < 3; attempt++) {
        if (cancelled) return;
        try {
          const res = await fetchLow(url(i + 1));
          if (cancelled) return;
          if (!res.ok) throw new Error(String(res.status));
          const blob = await res.blob();
          if (cancelled) return;
          const bmp = await createImageBitmap(blob);
          if (cancelled) {
            bmp.close?.();
            return;
          }
          images.current[i] = bmp;
          return;
        } catch {
          await wait(800 * (attempt + 1));
        }
      }
      if (!cancelled) await loadViaImg(i);
    };

    const load = async (i: number) => {
      if (images.current[i]) return;
      if (hasBitmap) await loadViaBitmap(i);
      else await loadViaImg(i);
      if (cancelled) return;
      if (i === 0) {
        draw(0, true);
        onFirstFrame?.();
      } else if (Math.abs(i - current.current) < 4) {
        // A nearby frame just arrived — redraw the current position to use it.
        lastDrawnI.current = -1;
        lastDrawnT.current = -1;
        draw(current.current, true);
      }
    };

    // ── Queue management ────────────────────────────────────────────────
    const queue: number[] = [];
    const seenInQueue = new Set<number>();
    const loaded = () => images.current;

    const enqueue = (list: number[]) => {
      for (const i of list) {
        if (!seenInQueue.has(i) && !loaded()[i]) {
          seenInQueue.add(i);
          queue.push(i);
        }
      }
    };

    // Phase 1: frame 1, then every 8th.
    enqueue([0]);
    for (let i = 0; i < count; i += 8) enqueue([i]);
    enqueue([count - 1]);

    // Phase 2 queued right after (density: 4 → 2 → 1). Skipped on Save-Data.
    let phase2Queued = false;
    const queuePhase2 = () => {
      if (phase2Queued || lite) return;
      phase2Queued = true;
      for (const step of [4, 2, 1]) {
        const list: number[] = [];
        for (let i = 0; i < count; i += step) list.push(i);
        enqueue(list);
      }
    };

    let running = 0;
    const MAX = 3;

    // Re-order the queue to prioritise frames nearest the current position,
    // biased in the scroll direction. Throttled to every 150 ms.
    let lastSort = 0;
    const reorder = () => {
      const now = performance.now();
      if (now - lastSort < 150 || queue.length < 2) return;
      lastSort = now;
      const cur = current.current;
      const dir = direction.current;
      queue.sort((a, b) => {
        const da = Math.abs(a - cur) + (Math.sign(a - cur) !== dir ? 0.5 : 0);
        const db = Math.abs(b - cur) + (Math.sign(b - cur) !== dir ? 0.5 : 0);
        return da - db;
      });
    };

    const pump = () => {
      if (cancelled) return;
      // If queue empty and phase 2 not yet queued, start phase 2 now.
      if (queue.length === 0 && !phase2Queued) queuePhase2();
      reorder();
      while (!cancelled && running < MAX && queue.length) {
        const i = queue.shift()!;
        running++;
        load(i).finally(() => {
          running--;
          pump();
        });
      }
    };

    // Start after page `load` + idle, as before.
    const begin = () => {
      const idle = (window as unknown as { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback;
      if (idle) idle(pump);
      else setTimeout(pump, 150);
    };
    if (document.readyState === 'complete') begin();
    else window.addEventListener('load', begin, { once: true });

    // Expose the pump so setProgress can nudge it when the user scrolls.
    pumpRef.current = pump;

    return () => {
      cancelled = true;
      pumpRef.current = null;
      const old = images.current;
      // Empty the list first so nothing can draw a frame we're about to release.
      images.current = [];
      for (const img of old) {
        if (img && !(img instanceof HTMLImageElement)) (img as ImageBitmap).close?.();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, enabled]);

  // ── Scroll-driven progress ─────────────────────────────────────────────
  const setProgress = useCallback(
    (p: number) => {
      const t = Math.max(0, Math.min(count - 1, p * (count - 1)));
      target.current = t;

      // Infer scroll direction.
      const d = t - lastTarget.current;
      if (Math.abs(d) > 0.01) direction.current = d > 0 ? 1 : -1;
      lastTarget.current = t;

      if (passthroughRef.current) {
        // Snap the smoothed index to the target and draw this frame.
        current.current = t;
        draw(t);
        pumpRef.current?.();
        return;
      }

      // Light exponential damping for non-Lenis paths.
      if (raf.current != null) return;
      const tick = (ts: number) => {
        const prev = lastTs.current ?? ts;
        const dt = Math.min(0.1, (ts - prev) / 1000);
        lastTs.current = ts;

        const diff = target.current - current.current;
        if (Math.abs(diff) < 0.01) {
          current.current = target.current;
        } else {
          current.current += diff * (1 - Math.exp(-dt * 18));
        }
        draw(current.current);
        pumpRef.current?.();

        if (Math.abs(target.current - current.current) > 0.001) {
          raf.current = requestAnimationFrame(tick);
        } else {
          raf.current = null;
          lastTs.current = null;
        }
      };
      raf.current = requestAnimationFrame(tick);
    },
    [count, draw]
  );

  useEffect(
    () => () => {
      if (raf.current != null) cancelAnimationFrame(raf.current);
    },
    []
  );

  return { canvasRef, setProgress };
}
