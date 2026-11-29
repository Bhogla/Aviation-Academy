import Link from 'next/link';
import { Plane, Shield, Users, Luggage, ArrowRight, type LucideIcon } from 'lucide-react';
import { getCourse, type CourseId } from '@/data/courses';

/**
 * "I want to become…" course picker. Sits directly below the homepage hero.
 * Each option maps to a Course by id; copy and link come from course data.
 */
interface Goal {
  id: CourseId;
  title: string;
  /** Fallback icon when the course has no photo. */
  fallbackIcon: LucideIcon;
}

const GOALS: Goal[] = [
  { id: 'cpl',          title: 'An airline pilot',     fallbackIcon: Plane },
  { id: 'cpss',         title: 'An Air Force pilot',   fallbackIcon: Shield },
  { id: 'cabin-crew',   title: 'Cabin crew',           fallbackIcon: Users },
  { id: 'ground-staff', title: 'Airport ground staff', fallbackIcon: Luggage },
];

export default function GoalSelector() {
  return (
    <section aria-label="Choose your career" className="relative z-10 bg-canvas px-5 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-[var(--radius-xl)] border border-line bg-canvas p-5 shadow-[var(--shadow-lg)] md:p-8">
          <p className="type-kicker mb-4 text-ink-muted md:mb-5">I want to become…</p>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 md:gap-4">
            {GOALS.map(({ id, title, fallbackIcon: Icon }) => {
              const course = getCourse(id);
              const sub = course.shortTitle;
              return (
                <Link
                  key={id}
                  href={course.slug}
                  className="group flex min-h-[112px] flex-col gap-3 rounded-[var(--radius-lg)] border border-line p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400 hover:shadow-[var(--shadow-md)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500 md:flex-row md:items-center md:p-5"
                >
                  {course.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={course.image.thumb}
                      alt=""
                      width={44}
                      height={44}
                      loading="lazy"
                      className="h-11 w-11 shrink-0 rounded-full object-cover ring-1 ring-line transition-shadow group-hover:ring-sky-200"
                    />
                  ) : (
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sky-100 transition-colors group-hover:bg-sky-200"
                      aria-hidden
                    >
                      <Icon size={20} className="text-sky-700" />
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.95rem] font-semibold leading-snug text-navy-700">{title}</span>
                    <span className="mt-0.5 block text-xs text-ink-muted">{sub}</span>
                  </span>
                  <ArrowRight
                    size={16}
                    className="hidden shrink-0 text-sky-700 transition-transform group-hover:translate-x-1 md:block"
                    aria-hidden
                  />
                </Link>
              );
            })}
          </div>
          <div className="mt-4 border-t border-line pt-4">
            <Link
              href="/courses"
              className="type-small font-medium text-sky-700 transition-colors hover:text-sky-800"
            >
              Not sure yet? Compare all courses →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
