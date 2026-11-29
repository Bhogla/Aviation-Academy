import type { Metadata } from 'next';
import LegalPage from '@/components/legal/LegalPage';
import { CONTACT, ORG } from '@/data/site';
import { abs } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'What Future Wings Aviation Academy collects through this website, why, who sees it and how to ask us to delete it.',
  alternates: { canonical: abs('/privacy') },
};

// ⚠️ plain-language draft; the client should have it legally reviewed
export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      href="/privacy"
      updated="27 November 2026"
      intro={`${ORG.legalName} ("Future Wings", "we") runs futurewingsavn.com. This policy explains what we collect and why.`}
    >
      <h2>What we collect</h2>
      <ul>
        <li>Details you give us in forms: name, mobile number, email, city, course interest, whether you&apos;re a student or parent, and any message.</li>
        <li>Your scholarship quiz score, if you take the quiz.</li>
        <li>Basic, anonymous website usage data (pages visited, device type) if analytics is enabled.</li>
        <li>The ad or link that brought you to the site (for example, an Instagram ad).</li>
      </ul>
      <h2>Why we collect it</h2>
      <ul>
        <li>To call or WhatsApp you about the course you asked about.</li>
        <li>To process your admission, scholarship or loan assistance.</li>
        <li>To understand which pages and ads help students most.</li>
      </ul>
      <h2>Who sees it</h2>
      <ul>
        <li>Our counselling and admissions team.</li>
        <li>Service providers who help run the website and forms, only for that purpose.</li>
        <li>We do <strong>not</strong> sell or rent your personal data.</li>
      </ul>
      <h2>How long we keep it</h2>
      <p>Enquiry data is kept for up to 24 months, then deleted unless you become a student.</p>
      <h2>Your choices</h2>
      <p>
        Ask us to stop contacting you, or to delete your data, by emailing{' '}
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or calling{' '}
        <a href={CONTACT.phone1Tel}>{CONTACT.phone1}</a>.
      </p>
      <h2>Contact</h2>
      <p>
        {ORG.legalName}, {CONTACT.addressFull}.
      </p>
    </LegalPage>
  );
}
