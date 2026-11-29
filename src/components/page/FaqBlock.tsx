import Accordion from '@/components/ui/Accordion';
import JsonLd from '@/components/page/JsonLd';
import { faqSchema } from '@/lib/schema';

export interface Faq {
  question: string;
  answer: string;
}

/** Accordion of FAQs + FAQPage JSON-LD. */
export default function FaqBlock({ items, idPrefix = 'faq' }: { items: Faq[]; idPrefix?: string }) {
  return (
    <>
      <JsonLd data={faqSchema(items)} />
      <Accordion items={items.map((f, i) => ({ id: `${idPrefix}-${i}`, question: f.question, answer: f.answer }))} />
    </>
  );
}
