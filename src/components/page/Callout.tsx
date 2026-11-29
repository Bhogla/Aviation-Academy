import { Info, CalendarDays, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/cn';

type Variant = 'eligibility' | 'notice' | 'warning' | 'note';

const STYLES: Record<Variant, { box: string; icon: React.ComponentType<{ size?: number; className?: string }>; iconCls: string }> = {
  eligibility: { box: 'bg-sky-50 border-l-4 border-sky-700', icon: CheckCircle2, iconCls: 'text-sky-700' },
  notice: { box: 'bg-amber-100 border-l-4 border-amber-400', icon: CalendarDays, iconCls: 'text-amber-800' },
  warning: { box: 'bg-amber-100 border-l-4 border-amber-400', icon: ShieldAlert, iconCls: 'text-amber-800' },
  note: { box: 'bg-navy-50 border-l-4 border-navy-700', icon: Info, iconCls: 'text-navy-700' },
};

interface CalloutProps {
  variant?: Variant;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

/** Tinted info box: eligibility, next-batch notice, warning or note. */
export default function Callout({ variant = 'note', title, children, className }: CalloutProps) {
  const s = STYLES[variant];
  const Icon = s.icon;
  return (
    <div className={cn('flex gap-4 rounded-[var(--radius-lg)] p-5 md:p-6', s.box, className)}>
      <Icon size={22} className={cn('mt-0.5 shrink-0', s.iconCls)} aria-hidden />
      <div className="min-w-0 type-body text-navy-700">
        {title && <p className="mb-1 font-semibold">{title}</p>}
        <div className="text-pretty [&_p+p]:mt-2">{children}</div>
      </div>
    </div>
  );
}
