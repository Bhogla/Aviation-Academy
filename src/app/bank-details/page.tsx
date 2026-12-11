import type { Metadata } from 'next';
import { ShieldAlert, Phone, MessageCircle, Landmark } from 'lucide-react';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import PageHero from '@/components/page/PageHero';
import CopyField from '@/components/bank/CopyField';
import { BANK, CONTACT } from '@/data/site';
import { waLink } from '@/lib/whatsapp';
import { abs } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Fee Payment Details',
  description: 'Official bank account for fee payments to Future Wings Aviation Academy. Always call to confirm before you transfer.',
  alternates: { canonical: abs('/bank-details') },
  robots: { index: false, follow: true },
};

const FIELDS = [
  { label: 'Account name', value: BANK.accountName, mono: false },
  { label: 'Bank', value: BANK.bank, mono: false },
  { label: 'Branch', value: BANK.branch, mono: false },
  { label: 'Account number', value: BANK.accountNumber },
  { label: 'IFSC', value: BANK.ifsc },
  { label: 'Customer ID', value: BANK.customerId },
];

export default function BankDetailsPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Fee Structure', href: '/fee-structure' },
          { name: 'Bank Details', href: '/bank-details' },
        ]}
        kicker="FEE PAYMENT"
        title="Fee payment details"
        intro="Use only this account for fee payments to Future Wings Aviation Academy."
        overlap
      />

      <section className="pb-16 md:pb-24">
        <Container size="slim">
          <div className="relative z-10 -mt-16 space-y-6 md:-mt-20">
            {/* Safety notice above the details */}
            <div className="flex gap-4 rounded-[var(--radius-xl)] border border-amber-400 bg-amber-100 p-5 shadow-[var(--shadow-md)] md:p-6" role="alert">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-canvas">
                <ShieldAlert size={22} className="text-amber-800" aria-hidden />
              </span>
              <div className="type-body text-navy-700 text-pretty">
                <p className="font-semibold">Before you pay, call us to confirm.</p>
                <p className="mt-1">
                  Fraudsters sometimes copy academy pages and change the account number. Always confirm these details
                  with our office on{' '}
                  <a href={CONTACT.phone1Tel} className="font-semibold underline underline-offset-2">
                    {CONTACT.phone1}
                  </a>{' '}
                  before every transfer. We will never ask you to pay into a personal account or by UPI to an individual.
                </p>
              </div>
            </div>

            {/* Account card */}
            <div className="overflow-hidden rounded-[var(--radius-xl)] border border-line bg-canvas shadow-[var(--shadow-lg)]">
              <div className="flex items-center gap-3 bg-navy-700 px-5 py-4 text-white sm:px-6">
                <Landmark size={20} className="text-sky-300" aria-hidden />
                <p className="font-semibold">Official academy account</p>
              </div>
              <dl>
                {FIELDS.map((f) => (
                  <CopyField key={f.label} label={f.label} value={f.value} mono={f.mono !== false} />
                ))}
              </dl>
            </div>

            {/* Reference */}
            <div className="rounded-[var(--radius-lg)] bg-sky-50 p-5 md:p-6">
              <p className="type-kicker text-sky-700">PAYMENT REFERENCE</p>
              <p className="mt-2 type-body text-navy-700 text-pretty">
                Use the student&apos;s <strong className="font-semibold">full name and mobile number</strong> as the payment
                reference, then WhatsApp the receipt to {CONTACT.whatsapp}.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button size="lg" href={CONTACT.phone1Tel} className="sm:flex-1">
                <Phone size={18} aria-hidden />
                Call to Confirm
              </Button>
              <Button
                size="lg"
                variant="whatsapp"
                external
                href={waLink(CONTACT.whatsappNumber, 'Hi Future Wings, I have made a fee payment. Sharing the receipt here.')}
                className="sm:flex-1"
              >
                <MessageCircle size={18} aria-hidden />
                Send Receipt on WhatsApp
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
