import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage from '@/components/legal/LegalPage';
import { ORG } from '@/data/site';
import { abs } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'Terms for using the Future Wings Aviation Academy website: course information, placements, loans, scholarships and fee payments.',
  alternates: { canonical: abs('/terms') },
};

// ⚠️ plain-language draft; the client should have it legally reviewed
export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" href="/terms" updated="27 November 2026">
      <ul>
        <li>
          Information on this website is for general guidance. Course details, fees, batch dates and eligibility can
          change. The latest details are confirmed in writing at admission.
        </li>
        <li>
          Future Wings is a pilot preparation and training institute, not a flying school. Licences are issued by the
          DGCA. Flying training happens at partner flying schools.
        </li>
        <li>
          Placement assistance means interview preparation, referrals and vacancy alerts. Final selection is made by
          employers and airlines.
        </li>
        <li>Education loans are decided by lenders. We don&apos;t guarantee approval or terms.</li>
        <li>
          Scholarship quiz results are subject to the scholarship rules shown on the{' '}
          <Link href="/scholarship-quiz">quiz page</Link>.
        </li>
        <li>Salary and pathway figures for international programmes are published recruitment information and may change.</li>
        <li>
          Fees must be paid only into the official account on our <Link href="/bank-details">Bank Details</Link> page,
          after confirming by phone.
        </li>
        <li>All content, logos and photos on this website belong to {ORG.legalName} unless stated otherwise.</li>
      </ul>
    </LegalPage>
  );
}
