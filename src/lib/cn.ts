/** Lightweight class name combiner (no tailwind-merge — avoids extra dep). */
export function cn(...classes: (string | undefined | null | false | 0)[]) {
  return classes.filter(Boolean).join(' ');
}
