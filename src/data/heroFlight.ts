/**
 * Scroll-driven "camera flight" hero.
 *
 * Frames live in /public/hero-flight/{desktop,mobile}/frame_0001.webp … (see manifest.json).
 * Chapters are expressed in VIDEO TIME (seconds), not frame numbers, so re-cutting
 * the video at a different frame rate keeps the headings on the same scenes.
 */
import manifest from '../../public/hero-flight/manifest.json';
import { getCourse } from '@/data/courses';

export const HERO_FRAMES = {
  count: manifest.desktop.count,
  width: manifest.desktop.width,
  height: manifest.desktop.height,
  fps: manifest.desktop.fps,
  /** 1-based frame number → URL */
  url: (n: number) => `/hero-flight/desktop/frame_${String(n).padStart(4, '0')}.webp`,
};

export const HERO_FRAMES_MOBILE = {
  count: manifest.mobile.count,
  width: manifest.mobile.width,
  height: manifest.mobile.height,
  fps: manifest.mobile.fps,
  url: (n: number) => `/hero-flight/mobile/frame_${String(n).padStart(4, '0')}.webp`,
};

/** Source video length in seconds (~19.1s). Drives time-based chapter mapping. */
export const HERO_VIDEO_DURATION: number = manifest.duration ?? 19.1;

/** Scroll length of the pinned hero, in viewport heights. */
export const HERO_SCROLL_VH = { mobile: 420, desktop: 600 };

export interface FlightChapter {
  id: string;
  /** Rail label */
  label: string;
  /**
   * Video time in seconds [start, end] where this chapter's text is fully visible.
   * Independent of frame rate so re-encoding at any fps doesn't shift the headings.
   */
  time: [number, number];
  kicker: string;
  title: string;
  text: string;
  courseId?: 'cpl' | 'cabin-crew' | 'ground-staff';
  linkLabel?: string;
  /** Horizontal placement on desktop. Defaults to 'left'. */
  align?: 'left' | 'center';
}

/*
  Scene map (video time in seconds):
    0.0 – 3.5    approach to the plane     → Welcome
    4.9 – 8.3    cockpit + door            → CPL
    9.5 – 12.5   cabin aisle               → Cabin Crew
    12.5 – 15.0  window → sunlight → out   (no text during transition)
    15.5 – 19.0  apron, ground staff       → Ground Staff
*/
export const FLIGHT_CHAPTERS: FlightChapter[] = [
  {
    id: 'welcome',
    label: 'Welcome',
    time: [0.0, 3.5],
    kicker: 'FUTURE WINGS AVIATION ACADEMY · DEHRADUN',
    title: 'Welcome to Future Wings Aviation Academy',
    text: 'Scroll to take the tour: the flight deck, the cabin and the airport. Every career mentored by a professional with 25+ years of experience in military and commercial aviation.',
  },
  {
    id: 'cpl',
    label: 'Pilot',
    time: [4.9, 8.3],
    kicker: '01 · THE FLIGHT DECK',
    title: getCourse('cpl')?.shortTitle ?? 'Commercial Pilot (CPL)',
    text: 'DGCA ground school in Dehradun or live online, then 200 hours of flying at a partner school. One mentor from Class 12 to your licence.',
    courseId: 'cpl',
    linkLabel: 'Explore the CPL programme',
    align: 'center',
  },
  {
    id: 'cabin',
    label: 'Cabin Crew',
    time: [9.5, 12.5],
    kicker: '02 · THE CABIN',
    title: getCourse('cabin-crew')?.shortTitle ?? 'Cabin Crew',
    text: "Grooming, safety and in-flight service training, with interview practice until you're ready for your first airline interview.",
    courseId: 'cabin-crew',
    linkLabel: 'Explore Cabin Crew training',
  },
  {
    id: 'ground',
    label: 'Ground Staff',
    time: [15.5, 19.0],
    kicker: '03 · THE AIRPORT',
    title: getCourse('ground-staff')?.shortTitle ?? 'Airport Ground Staff',
    text: 'Check-in, ramp, customer service and airport operations: the careers that keep every flight moving.',
    courseId: 'ground-staff',
    linkLabel: 'Explore Ground Staff training',
  },
];

/** Still frames used when motion is reduced — in video time (seconds). */
export const CHAPTER_STILL_TIMES: Record<string, number> = {
  welcome: 0.0,
  cpl:     6.1,
  cabin:   10.7,
  ground:  17.7,
};

/** Convert a video time (s) to a 1-based frame number for a given fps + count. */
export function timeToFrame(seconds: number, fps: number, count: number): number {
  return Math.max(1, Math.min(count, Math.round(seconds * fps) + 1));
}

/** Legacy helper: desktop still frames. Kept so existing imports of CHAPTER_STILLS compile. */
export const CHAPTER_STILLS: Record<string, number> = Object.fromEntries(
  Object.entries(CHAPTER_STILL_TIMES).map(([id, t]) => [
    id,
    timeToFrame(t, HERO_FRAMES.fps, HERO_FRAMES.count),
  ])
);
