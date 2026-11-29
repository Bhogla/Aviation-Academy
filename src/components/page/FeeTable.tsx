import { cn } from '@/lib/cn';

export interface FeeRow {
  num?: string;
  label: string;
  amount: string;
}

interface FeeTableProps {
  rows: FeeRow[];
  total?: { label: string; amount: string };
  caption?: string;
  className?: string;
}

/** Fee table on desktop; stacked rows on mobile. Navy header, zebra rows, mono amounts. */
export default function FeeTable({ rows, total, caption, className }: FeeTableProps) {
  return (
    <div className={cn('overflow-hidden rounded-[var(--radius-lg)] border border-line bg-canvas shadow-[var(--shadow-sm)]', className)}>
      <table className="w-full border-collapse text-left">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead className="hidden sm:table-header-group">
          <tr className="bg-navy-700 text-white">
            <th scope="col" className="w-16 px-5 py-4 type-kicker font-medium">#</th>
            <th scope="col" className="px-5 py-4 type-kicker font-medium">Milestone</th>
            <th scope="col" className="px-5 py-4 text-right type-kicker font-medium">Amount (₹)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr
              key={r.label}
              className={cn(
                'flex flex-wrap items-baseline gap-x-3 border-b border-line px-5 py-4 sm:table-row sm:px-0 sm:py-0',
                i % 2 === 1 && 'bg-cloud'
              )}
            >
              <td className="font-mono text-sm text-sky-700 sm:px-5 sm:py-4">{r.num ?? String(i + 1).padStart(2, '0')}</td>
              <td className="min-w-0 flex-1 type-body text-ink sm:px-5 sm:py-4">{r.label}</td>
              <td className="w-full font-mono text-base font-medium text-navy-700 sm:w-auto sm:px-5 sm:py-4 sm:text-right whitespace-nowrap">
                {r.amount}
              </td>
            </tr>
          ))}
        </tbody>
        {total && (
          <tfoot>
            <tr className="flex items-baseline justify-between bg-sky-50 px-5 py-5 sm:table-row sm:px-0 sm:py-0">
              <td className="hidden sm:table-cell sm:px-5 sm:py-5" />
              <th scope="row" className="type-h4 text-navy-700 sm:px-5 sm:py-5">{total.label}</th>
              <td className="font-mono text-lg font-semibold text-navy-700 sm:px-5 sm:py-5 sm:text-right whitespace-nowrap">
                {total.amount}
              </td>
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  );
}
