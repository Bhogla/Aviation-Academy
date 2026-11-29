import type { LucideIcon } from 'lucide-react';
import Container from '@/components/ui/Container';

export interface GlanceItem {
  icon: LucideIcon;
  label: string;
  value: string;
}

/** Four key facts in a white card that overlaps the bottom of the page hero. */
export default function GlanceStrip({ items }: { items: GlanceItem[] }) {
  return (
    <div className="relative z-10 -mt-14 md:-mt-20">
      <Container>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-xl)] border border-line bg-line shadow-[var(--shadow-lg)] lg:grid-cols-4">
          {items.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-3 bg-canvas p-4 md:gap-4 md:p-6">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-100 md:h-12 md:w-12">
                <Icon size={20} className="text-sky-700" aria-hidden />
              </span>
              <div className="min-w-0">
                <dt className="text-xs text-ink-muted md:text-sm">{label}</dt>
                <dd className="font-display text-base font-semibold leading-tight text-navy-700 md:text-lg">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </Container>
    </div>
  );
}
