'use client';

const KEY = 'fw_utm';
const UTM_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const;

/** Call once on first page load (in layout or root page) to persist UTM params. */
export function captureUtm(): void {
  if (typeof window === 'undefined') return;
  try {
    const params = new URLSearchParams(window.location.search);
    const data: Record<string, string> = {};
    for (const key of UTM_PARAMS) {
      const val = params.get(key);
      if (val) data[key] = val;
    }
    if (Object.keys(data).length > 0) {
      sessionStorage.setItem(KEY, JSON.stringify(data));
    }
  } catch {
    // sessionStorage unavailable (private mode, etc.) — silently ignore
  }
}

/** Returns the stored UTM data, or an empty object. */
export function getUtm(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? '{}');
  } catch {
    return {};
  }
}
