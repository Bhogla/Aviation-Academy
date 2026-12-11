'use client';

import { useState } from 'react';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Kicker from '@/components/ui/Kicker';
import Accordion, { type AccordionItem } from '@/components/ui/Accordion';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import RadioGroup from '@/components/ui/RadioGroup';
import Checkbox from '@/components/ui/Checkbox';
import Modal from '@/components/ui/Modal';
import EnquiryForm from '@/components/forms/EnquiryForm';
import { MessageCircle, Plane, Shield, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { CONTACT } from '@/data/site';
import { CPL_FEE_TOTAL } from '@/data/courses';

// ── Colour tokens ────────────────────────────────────────────────────────────
const COLOR_GROUPS = [
  {
    name: 'NAVY (Primary)',
    swatches: [
      { token: 'navy-50', hex: '#F2F6FB', dark: false },
      { token: 'navy-100', hex: '#E3EBF5', dark: false },
      { token: 'navy-200', hex: '#C3D3E7', dark: false },
      { token: 'navy-300', hex: '#93AECF', dark: false },
      { token: 'navy-400', hex: '#5F84B0', dark: true },
      { token: 'navy-500', hex: '#3B6294', dark: true },
      { token: 'navy-600', hex: '#274B7A', dark: true },
      { token: 'navy-700', hex: '#183961', dark: true, primary: true },
      { token: 'navy-800', hex: '#102A4A', dark: true },
      { token: 'navy-900', hex: '#0B1E36', dark: true },
      { token: 'navy-950', hex: '#07142A', dark: true },
    ],
  },
  {
    name: 'SKY BLUE (Brand / Action)',
    swatches: [
      { token: 'sky-50', hex: '#F0F9FF', dark: false },
      { token: 'sky-100', hex: '#E0F2FE', dark: false },
      { token: 'sky-200', hex: '#BAE6FD', dark: false },
      { token: 'sky-300', hex: '#7DD3FC', dark: false },
      { token: 'sky-400', hex: '#48B4E2', dark: false },
      { token: 'sky-500', hex: '#0EA5E9', dark: true },
      { token: 'sky-600', hex: '#0284C7', dark: true },
      { token: 'sky-700', hex: '#0277BD', dark: true, primary: true },
      { token: 'sky-800', hex: '#0369A1', dark: true },
      { token: 'sky-900', hex: '#075985', dark: true },
    ],
  },
  {
    name: 'AMBER (Highlight only ≤3%)',
    swatches: [
      { token: 'amber-100', hex: '#FEF3C7', dark: false },
      { token: 'amber-400', hex: '#FDC700', dark: false, primary: true },
      { token: 'amber-800', hex: '#92510D', dark: true },
    ],
  },
  {
    name: 'NEUTRALS',
    swatches: [
      { token: 'canvas #FFFFFF', hex: '#FFFFFF', dark: false },
      { token: 'cloud #F5F9FD', hex: '#F5F9FD', dark: false },
      { token: 'line #E2E8F0', hex: '#E2E8F0', dark: false },
      { token: 'line-strong #6B7F99', hex: '#6B7F99', dark: true },
      { token: 'ink #0F1E33', hex: '#0F1E33', dark: true },
      { token: 'ink-muted #475467', hex: '#475467', dark: true },
    ],
  },
  {
    name: 'SEMANTIC',
    swatches: [
      { token: 'success', hex: '#1F8A4C', dark: true },
      { token: 'error', hex: '#C62E3A', dark: true },
      { token: 'warning', hex: '#92510D', dark: true },
      { token: 'whatsapp', hex: '#25D366', dark: true },
    ],
  },
];

const FAQ_ITEMS: AccordionItem[] = [
  {
    id: 'q1',
    question: 'Is Future Wings a DGCA-approved ground school?',
    answer:
      'No ground school in India is "DGCA approved". That phrase is not used by the regulator. Future Wings prepares students for the DGCA computer-based theory examinations. The licence is issued by the DGCA after you pass the exams, complete 200 flying hours, and clear the medical.',
  },
  {
    id: 'q2',
    question: 'Can I study online from outside Dehradun?',
    answer:
      'Yes. The CPL ground school runs both online and offline. Students from across India attend the online batches. You join flying training at our partner schools at the stage that suits you.',
  },
  {
    id: 'q3',
    question: 'What is the minimum age to start the CPL programme?',
    answer:
      'You can start ground school from age 17. The DGCA requires you to be at least 18 at the time of licence issue. Flying training typically begins after the theory phase.',
  },
];

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-4">
      <h2 className="type-h3 text-navy-700 pb-2 border-b border-line">{title}</h2>
      {children}
    </div>
  );
}

export default function StyleguidePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [enquirySheetOpen, setEnquirySheetOpen] = useState(false);
  const [radioVal, setRadioVal] = useState('');
  const [checkVal, setCheckVal] = useState(false);
  const [inputVal, setInputVal] = useState('');

  return (
    <div className="pt-20 pb-32 bg-canvas">
      <Container>
        <div className="py-12 border-b border-line mb-12">
          <Kicker>DESIGN SYSTEM</Kicker>
          <h1 className="type-h1 text-navy-700">Style Guide</h1>
          <p className="type-body-lg text-ink-muted mt-2">
            Future Wings Aviation Academy · Every token, type style, component and state.
          </p>
        </div>

        <div className="space-y-20">

          {/* ── GRADIENTS ─────────────────────────────────────────────────── */}
          <Block title="Gradients">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-[var(--radius-lg)] overflow-hidden h-40 flex items-end p-4" style={{ background: 'var(--grad-sky)' }}>
                <span className="type-kicker text-sky-700">grad-sky</span>
              </div>
              <div className="rounded-[var(--radius-lg)] overflow-hidden h-40 flex items-end p-4" style={{ background: 'var(--grad-altitude)' }}>
                <span className="type-kicker text-sky-300">grad-altitude</span>
              </div>
              <div className="rounded-[var(--radius-lg)] overflow-hidden h-40 flex items-end p-4 bg-navy-900" style={{ background: 'var(--grad-photo)' }}>
                <span className="type-kicker text-white">grad-photo</span>
              </div>
              <div className="rounded-[var(--radius-lg)] overflow-hidden h-40 flex items-end p-4 bg-cloud">
                <div className="w-full h-1" style={{ background: 'var(--grad-swoosh)' }} />
              </div>
            </div>
            <p className="type-small text-ink-muted">grad-swoosh shown as the 3px top line used in footer and section accents</p>
          </Block>

          {/* ── COLOURS ───────────────────────────────────────────────────── */}
          <Block title="Colour palette">
            <div className="space-y-8">
              {COLOR_GROUPS.map((group) => (
                <div key={group.name}>
                  <p className="type-small font-semibold text-ink-muted uppercase tracking-wider mb-3">{group.name}</p>
                  <div className="flex flex-wrap gap-2">
                    {group.swatches.map((s) => (
                      <div key={s.token} className="flex flex-col items-center gap-1">
                        <div
                          className={`w-16 h-16 rounded-[var(--radius-md)] border border-line flex items-end justify-center pb-1 ${s.primary ? 'ring-2 ring-offset-1 ring-sky-500' : ''}`}
                          style={{ background: s.hex }}
                        >
                          {s.primary && <span style={{ color: s.dark ? 'white' : '#183961', fontSize: '0.6rem', fontWeight: 700 }}>★</span>}
                        </div>
                        <span className="type-small text-ink-muted text-center" style={{ fontSize: '0.65rem' }}>{s.token}</span>
                        <span className="text-ink-muted text-center" style={{ fontSize: '0.6rem' }}>{s.hex}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Block>

          {/* ── TYPOGRAPHY ────────────────────────────────────────────────── */}
          <Block title="Typography scale">
            <div className="space-y-6 overflow-x-auto">
              {[
                { className: 'type-display', label: 'display · Sora 700 · clamp(2.5rem,6vw,4.5rem)', text: 'The sky is waiting.' },
                { className: 'type-h1', label: 'h1 · Sora 700 · clamp(2rem,4.5vw,3.25rem)', text: 'Your career in aviation starts here.' },
                { className: 'type-h2', label: 'h2 · Sora 700 · clamp(1.75rem,3.5vw,2.5rem)', text: 'Five paths to the cockpit.' },
                { className: 'type-h3', label: 'h3 · Sora 600 · clamp(1.25rem,2vw,1.5rem)', text: 'Commercial Pilot Licence (CPL)' },
                { className: 'type-h4', label: 'h4 · Sora 600 · 1.125rem', text: 'Ground school: 3 months' },
                { className: 'type-body-lg', label: 'body-lg · Inter 400 · 1.125rem', text: 'The CPL programme covers all 6 DGCA theory subjects, followed by 200 hours of flying training at a partner school.' },
                { className: 'type-body', label: 'body · Inter 400 · 1rem', text: 'Admission is subject to eligibility and document verification. Training timelines may vary with weather, operational factors and student performance.' },
                { className: 'type-small', label: 'small · Inter 400/500 · 0.875rem', text: 'By submitting, you agree to be contacted by Future Wings Aviation Academy by phone or WhatsApp.' },
                { className: 'type-kicker', label: 'kicker · JetBrains Mono 500 · 0.75rem · 0.14em tracking', text: 'CPL GROUND SCHOOL · DGCA EXAM PREP · ONLINE & OFFLINE' },
                { className: 'type-stat', label: 'stat · Sora 700 · clamp(2.25rem,5vw,3.5rem)', text: '800+' },
              ].map(({ className, label, text }) => (
                <div key={className} className="pb-4 border-b border-line last:border-0">
                  <p className="type-small text-ink-muted mb-1">{label}</p>
                  <p className={`${className} text-navy-700`} style={{ maxWidth: '65ch' }}>{text}</p>
                </div>
              ))}
            </div>
          </Block>

          {/* ── BUTTONS ───────────────────────────────────────────────────── */}
          <Block title="Buttons">
            <div className="space-y-8">
              <div>
                <p className="type-small text-ink-muted mb-3">Variants</p>
                <div className="flex flex-wrap gap-3 items-center">
                  <Button variant="primary">Book Free Counselling</Button>
                  <Button variant="secondary">Explore Courses</Button>
                  <Button variant="outline">Download Brochure</Button>
                  <Button variant="ghost">Read more</Button>
                  <Button variant="whatsapp"><MessageCircle size={16} aria-hidden /> Chat on WhatsApp</Button>
                </div>
              </div>
              <div>
                <p className="type-small text-ink-muted mb-3">Sizes</p>
                <div className="flex flex-wrap gap-3 items-center">
                  <Button variant="primary" size="sm">Small</Button>
                  <Button variant="primary" size="md">Medium (default)</Button>
                  <Button variant="primary" size="lg">Large</Button>
                </div>
              </div>
              <div>
                <p className="type-small text-ink-muted mb-3">States</p>
                <div className="flex flex-wrap gap-3 items-center">
                  <Button variant="primary">Default</Button>
                  <Button variant="primary" loading>Loading</Button>
                  <Button variant="primary" disabled>Disabled</Button>
                  <Button variant="secondary" disabled>Disabled</Button>
                  <Button variant="outline" disabled>Disabled</Button>
                </div>
              </div>
              {/* On dark (grad-altitude) */}
              <div className="rounded-[var(--radius-lg)] p-6" style={{ background: 'var(--grad-altitude)' }}>
                <p className="type-small text-navy-200 mb-3">On dark background (grad-altitude)</p>
                <div className="flex flex-wrap gap-3 items-center">
                  <Button variant="primary">Book Free Counselling</Button>
                  <Button variant="outline" className="border-white text-white hover:bg-white/10 hover:border-white">Learn more</Button>
                  <Button variant="ghost" className="text-sky-300">View details</Button>
                </div>
              </div>
            </div>
          </Block>

          {/* ── BADGES ────────────────────────────────────────────────────── */}
          <Block title="Badges / chips">
            <div className="flex flex-wrap gap-3 items-center">
              <Badge variant="navy">CPL</Badge>
              <Badge variant="sky">ONLINE & OFFLINE</Badge>
              <Badge variant="amber">Next batch TBC</Badge>
              <Badge variant="success">Eligible</Badge>
              <Badge variant="muted">3 MONTHS</Badge>
            </div>
          </Block>

          {/* ── CARDS ─────────────────────────────────────────────────────── */}
          <Block title="Cards">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card hoverable className="p-6">
                <div className="w-12 h-12 rounded-full bg-sky-100 flex items-center justify-center mb-4">
                  <Plane size={22} className="text-sky-700" aria-hidden />
                </div>
                <Kicker>3 MONTHS · ONLINE & OFFLINE</Kicker>
                <h3 className="type-h3 text-navy-700 mt-1 mb-2">Commercial Pilot (CPL)</h3>
                <p className="type-small text-ink-muted mb-4">
                  DGCA theory ground school followed by 200 hours of flying training at a partner school.
                </p>
                <ul className="space-y-1.5 mb-5">
                  {['10+2 with Physics and Mathematics', 'Minimum age 17 to start', 'Class 2 medical required'].map((t) => (
                    <li key={t} className="flex items-start gap-2 type-small text-ink">
                      <CheckCircle size={14} className="text-success mt-0.5 shrink-0" aria-hidden />
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-line">
                  <Badge variant="amber">{CPL_FEE_TOTAL}</Badge>
                  <span className="type-small text-sky-700 font-medium">View course</span>
                </div>
              </Card>

              <Card hoverable className="p-6">
                <div className="w-12 h-12 rounded-full bg-sky-100 flex items-center justify-center mb-4">
                  <Shield size={22} className="text-sky-700" aria-hidden />
                </div>
                <Kicker>CPSS COACHING</Kicker>
                <h3 className="type-h3 text-navy-700 mt-1 mb-2">CPSS Coaching</h3>
                <p className="type-small text-ink-muted mb-4">
                  One attempt in a lifetime. Machine-style practice, cognitive drills and SSB guidance.
                </p>
              </Card>

              <Card className="p-6 bg-navy-50 border border-navy-100">
                <Info size={20} className="text-sky-700 mb-3" aria-hidden />
                <h4 className="type-h4 text-navy-700 mb-2">Information callout card</h4>
                <p className="type-small text-ink-muted">
                  Navy-50 background card for important notes and guidance sections.
                </p>
              </Card>
            </div>
          </Block>

          {/* ── CALLOUTS ──────────────────────────────────────────────────── */}
          <Block title="Info callouts">
            <div className="space-y-4 max-w-2xl">
              <div className="bg-sky-50 border-l-4 border-sky-700 rounded-r-[var(--radius-md)] px-5 py-4">
                <p className="type-small font-semibold text-sky-700 mb-2">Eligibility</p>
                <ul className="space-y-1">
                  {['10+2 with Physics and Mathematics', 'Age 17+ to start, 18 for licence issue'].map((t) => (
                    <li key={t} className="flex items-center gap-2 type-small text-ink">
                      <CheckCircle size={14} className="text-success shrink-0" aria-hidden />{t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-amber-100 rounded-[var(--radius-md)] px-5 py-4 flex items-start gap-3">
                <AlertCircle size={18} className="text-amber-800 mt-0.5 shrink-0" aria-hidden />
                <p className="type-small text-amber-800 font-medium">
                  Next CPL batch: date to be confirmed. Add yourself to the waitlist.
                </p>
              </div>
              <div className="bg-navy-50 rounded-[var(--radius-md)] px-5 py-4 flex items-start gap-3">
                <Info size={18} className="text-navy-700 mt-0.5 shrink-0" aria-hidden />
                <p className="type-small text-navy-700">
                  Future Wings is a pilot preparation institute, not a flying school. Flying training is at partner schools.
                </p>
              </div>
            </div>
          </Block>

          {/* ── ACCORDION ─────────────────────────────────────────────────── */}
          <Block title="Accordion / FAQ">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <p className="type-small text-ink-muted mb-4">Light background</p>
                <Accordion items={FAQ_ITEMS} variant="dark" />
              </div>
              <div className="rounded-[var(--radius-lg)] p-6" style={{ background: 'var(--grad-altitude)' }}>
                <p className="type-small text-navy-200 mb-4">Dark background (grad-altitude)</p>
                <Accordion items={FAQ_ITEMS} variant="light" />
              </div>
            </div>
          </Block>

          {/* ── FORM FIELDS ───────────────────────────────────────────────── */}
          <Block title="Form fields">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl">
              <div className="space-y-4">
                <p className="type-small text-ink-muted">Default states</p>
                <Input
                  id="sg-name"
                  label="Full name"
                  type="text"
                  placeholder="e.g. Aarav Sharma"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  required
                />
                <Select
                  id="sg-course"
                  label="Course interested in"
                  options={[
                    { value: 'cpl', label: 'Commercial Pilot (CPL)' },
                    { value: 'cpss', label: 'CPSS Coaching' },
                  ]}
                  placeholder="Choose a course…"
                  required
                />
                <Textarea
                  id="sg-message"
                  label="Message"
                  placeholder="Your question (optional)"
                />
                <RadioGroup
                  legend="I am a"
                  name="sg-role"
                  options={[{ value: 'student', label: 'Student' }, { value: 'parent', label: 'Parent' }]}
                  value={radioVal}
                  onChange={setRadioVal}
                  required
                />
                <Checkbox
                  id="sg-consent"
                  label="I agree to be contacted by Future Wings by phone or WhatsApp."
                  checked={checkVal}
                  onChange={setCheckVal}
                />
              </div>

              <div className="space-y-4">
                <p className="type-small text-ink-muted">Error states</p>
                <Input
                  id="sg-name-err"
                  label="Full name"
                  type="text"
                  value=""
                  onChange={() => {}}
                  error="Please enter your name."
                  required
                />
                <Input
                  id="sg-phone-err"
                  label="Mobile number"
                  type="tel"
                  value="123"
                  onChange={() => {}}
                  error="Please enter a valid 10-digit mobile number."
                  required
                />
                <Select
                  id="sg-course-err"
                  label="Course"
                  options={[{ value: 'cpl', label: 'Commercial Pilot (CPL)' }]}
                  placeholder="Choose a course…"
                  error="Please choose a course, or pick 'Not sure yet'."
                  required
                />
              </div>
            </div>
          </Block>

          {/* ── MODAL / SHEET ─────────────────────────────────────────────── */}
          <Block title="Modal and Sheet">
            <div className="flex flex-wrap gap-4">
              <Button variant="secondary" onClick={() => setModalOpen(true)}>Open modal</Button>
              <Button variant="outline" onClick={() => setSheetOpen(true)}>Open sheet</Button>
              <Button variant="primary" onClick={() => setEnquirySheetOpen(true)}>Enquiry form</Button>
            </div>
          </Block>

          {/* ── SHADOWS & RADIUS ──────────────────────────────────────────── */}
          <Block title="Shadows and radius">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: 'shadow-sm', shadow: 'var(--shadow-sm)' },
                { label: 'shadow-md', shadow: 'var(--shadow-md)' },
                { label: 'shadow-lg', shadow: 'var(--shadow-lg)' },
                { label: 'shadow-blue', shadow: 'var(--shadow-blue)' },
              ].map(({ label, shadow }) => (
                <div
                  key={label}
                  className="bg-canvas rounded-[var(--radius-lg)] p-5 flex items-center justify-center h-24 border border-line"
                  style={{ boxShadow: shadow }}
                >
                  <span className="type-kicker text-ink-muted">{label}</span>
                </div>
              ))}
              {[
                { r: 8, label: 'radius-sm' },
                { r: 12, label: 'radius-md' },
                { r: 16, label: 'radius-lg' },
                { r: 24, label: 'radius-xl' },
              ].map(({ r, label }) => (
                <div
                  key={r}
                  className="bg-sky-100 p-5 flex items-center justify-center h-16"
                  style={{ borderRadius: r }}
                >
                  <span className="type-kicker text-sky-700">{label} {r}px</span>
                </div>
              ))}
            </div>
          </Block>

          {/* ── FORM SUCCESS / ERROR ──────────────────────────────────────── */}
          <Block title="Form states (success / error)">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl">
              <div className="bg-canvas rounded-[var(--radius-lg)] shadow-[var(--shadow-md)] p-8 flex flex-col items-center text-center gap-5">
                <CheckCircle size={48} className="text-success" aria-hidden />
                <h3 className="type-h3 text-navy-700">Thank you, Aarav. You&apos;re on our list.</h3>
                <p className="type-body text-ink-muted">
                  Our counsellor will call you on 9876543210 within one working day (Mon–Sat, 9 AM – 6 PM). Want a faster reply?
                </p>
                <Button variant="whatsapp" size="md">
                  <MessageCircle size={16} aria-hidden /> Chat on WhatsApp now
                </Button>
              </div>

              <div className="bg-canvas rounded-[var(--radius-lg)] shadow-[var(--shadow-md)] p-8 space-y-4">
                <div role="alert" className="rounded-[var(--radius-sm)] bg-red-50 border border-error px-4 py-3 text-sm text-error">
                  Something went wrong and your details didn&apos;t reach us. Please call{' '}
                  <a href={`tel:+${CONTACT.phone1.replace(/\D/g, '')}`} className="font-semibold underline">{CONTACT.phone1}</a>{' '}
                  or message us on WhatsApp.
                </div>
                <p className="type-small text-ink-muted">
                  Error state displayed when NEXT_PUBLIC_LEAD_ENDPOINT is missing or the network request fails.
                </p>
              </div>
            </div>
          </Block>

        </div>
      </Container>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Example modal" variant="modal">
        <p className="type-body text-ink-muted">
          This is a centred dialog modal. Click outside or press Esc to close. Focus is trapped inside.
        </p>
        <div className="flex gap-3 mt-6">
          <Button variant="primary" onClick={() => setModalOpen(false)}>Confirm</Button>
          <Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
        </div>
      </Modal>

      <Modal isOpen={sheetOpen} onClose={() => setSheetOpen(false)} title="Example sheet" variant="sheet">
        <p className="type-body text-ink-muted">
          This is a bottom sheet. It slides up from the bottom. Used for the enquiry form on mobile.
        </p>
        <div className="mt-6">
          <Button variant="secondary" className="w-full" onClick={() => setSheetOpen(false)}>Close</Button>
        </div>
      </Modal>

      <Modal isOpen={enquirySheetOpen} onClose={() => setEnquirySheetOpen(false)} variant="sheet">
        <EnquiryForm onSuccess={() => setEnquirySheetOpen(false)} />
      </Modal>
    </div>
  );
}
