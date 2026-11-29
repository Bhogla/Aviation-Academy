/** Shared motion tokens — import these everywhere instead of inline values. */

export const ease = {
  out:   [0.22, 1, 0.36, 1] as [number, number, number, number],
  inOut: [0.65, 0, 0.35, 1] as [number, number, number, number],
};

export const dur = {
  fast:  0.15,
  base:  0.25,
  enter: 0.5,
  hero:  0.7,
};

/** Translate offsets for reveal animations. */
export const distance = {
  mobile:  16,
  desktop: 24,
};

/** Per-item stagger delay (seconds). Max list = 7 items → 0.42s total. */
export const stagger = 0.06;

/**
 * Shared viewport settings for all scroll reveals.
 * amount:0.15 (not 0.2) prevents tall items from staying invisible on fast scroll.
 * margin: pre-trigger 8% before the bottom of the viewport.
 */
export const viewport = {
  once:   true,
  amount: 0.15,
  margin: '0px 0px -8% 0px',
} as const;
