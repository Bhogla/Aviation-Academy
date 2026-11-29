import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import JsonLd from '@/components/page/JsonLd';
import { breadcrumbSchema } from '@/lib/schema';

export interface Crumb {
  name: string;
  href: string;
}

/** Visible breadcrumb trail + BreadcrumbList JSON-LD. Last item is the current page. */
export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ name: 'Home', href: '/' }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbSchema(all)} />
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1.5 type-small text-ink-muted">
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.href} className="flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className="text-navy-700 font-medium">
                    {c.name}
                  </span>
                ) : (
                  <>
                    <Link href={c.href} className="hover:text-sky-700 transition-colors">
                      {c.name}
                    </Link>
                    <ChevronRight size={14} aria-hidden className="text-line-strong" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
