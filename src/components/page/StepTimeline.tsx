import { cn } from '@/lib/cn';

export interface Step {
  title: string;
  text?: string;
  meta?: string;
}

/** Vertical numbered timeline with a dashed flight-path line. */
export default function StepTimeline({ steps, className }: { steps: Step[]; className?: string }) {
  return (
    <ol className={cn('relative', className)}>
      {steps.map((s, i) => {
        const last = i === steps.length - 1;
        return (
          <li key={s.title} className="relative flex gap-5 pb-8 last:pb-0">
            {!last && (
              <span
                aria-hidden
                className="absolute left-[19px] top-11 bottom-1 w-0 border-l-2 border-dashed border-sky-300"
              />
            )}
            <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-sky-700 bg-canvas font-mono text-sm font-medium text-navy-700">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="min-w-0 pt-1.5">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="type-h4 text-navy-700">{s.title}</h3>
                {s.meta && <span className="type-kicker text-sky-700">{s.meta}</span>}
              </div>
              {s.text && <p className="type-body mt-1.5 max-w-[62ch] text-ink-muted text-pretty">{s.text}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
