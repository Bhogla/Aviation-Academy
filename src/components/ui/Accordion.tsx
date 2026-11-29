'use client';

import { useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { Plus, X } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface AccordionItem {
  id: string;
  question: string;
  answer: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  className?: string;
  /** 'light' = white text on dark backgrounds */
  variant?: 'dark' | 'light';
}

export default function Accordion({ items, className, variant = 'dark' }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => setOpenId(openId === id ? null : id);

  return (
    <div className={cn('divide-y divide-line', className)}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`accordion-panel-${item.id}`}
              id={`accordion-trigger-${item.id}`}
              onClick={() => toggle(item.id)}
              className={cn(
                'flex w-full items-center justify-between gap-4 py-5 text-left',
                'transition-colors duration-150',
                'focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500 focus-visible:outline-offset-2',
                variant === 'light' ? 'text-white hover:text-sky-200' : 'text-navy-700 hover:text-sky-700'
              )}
            >
              <span className="font-semibold leading-snug pr-4">{item.question}</span>
              <span
                className={cn(
                  'shrink-0 flex items-center justify-center w-8 h-8 rounded-full transition-transform duration-200',
                  variant === 'light' ? 'bg-white/10 text-sky-300' : 'bg-sky-100 text-sky-700'
                )}
                aria-hidden
              >
                {isOpen ? <X size={16} strokeWidth={2} /> : <Plus size={16} strokeWidth={2} />}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <m.div
                  id={`accordion-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`accordion-trigger-${item.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div
                    className={cn(
                      'pb-5 pr-10 type-body leading-relaxed',
                      variant === 'light' ? 'text-navy-200' : 'text-ink-muted'
                    )}
                  >
                    {item.answer}
                  </div>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
