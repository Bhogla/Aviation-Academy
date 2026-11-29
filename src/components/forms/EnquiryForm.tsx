'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { CheckCircle, MessageCircle } from 'lucide-react';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import RadioGroup from '@/components/ui/RadioGroup';
import Button from '@/components/ui/Button';
import { CONTACT, WA_MESSAGES } from '@/data/site';
import { COURSES } from '@/data/courses';
import { getUtm } from '@/lib/utm';
import { waLink } from '@/lib/whatsapp';

type FormState = 'idle' | 'submitting' | 'success' | 'error';

interface FormValues {
  name: string;
  phone: string;
  email: string;
  course: string;
  role: string;
  city: string;
  mode: string;
  message: string;
  website: string; // honeypot
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

function courseOptions(defaultCourse: string) {
  return [
    ...COURSES.filter((c) => c.published || c.id === defaultCourse).map((c) => ({
      value: c.id,
      label: c.shortTitle,
    })),
    { value: 'not-sure', label: 'Not sure yet, guide me' },
  ];
}

const ROLE_OPTIONS = [
  { value: 'student', label: 'Student' },
  { value: 'parent', label: 'Parent' },
  { value: 'professional', label: 'Working professional' },
];

const MODE_OPTIONS = [
  { value: 'online', label: 'Online' },
  { value: 'offline', label: 'Offline (Dehradun)' },
  { value: 'not-sure', label: 'Not sure' },
];

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  const phone = values.phone.replace(/\D/g, '');
  if (!phone || phone.length !== 10) errors.phone = 'Please enter a valid 10-digit mobile number.';
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = "That email doesn't look right.";
  if (!values.course) errors.course = "Please choose a course, or pick 'Not sure yet'.";
  if (!values.role) errors.role = 'Please select one option.';
  return errors;
}

interface EnquiryFormProps {
  defaultCourse?: string;
  onSuccess?: () => void;
}

export default function EnquiryForm({ defaultCourse = '', onSuccess }: EnquiryFormProps) {
  const pathname = usePathname();
  const [state, setState] = useState<FormState>('idle');
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    email: '',
    course: defaultCourse,
    role: '',
    city: '',
    mode: '',
    message: '',
    website: '', // honeypot — must stay empty
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedName, setSubmittedName] = useState('');
  const [submittedPhone, setSubmittedPhone] = useState('');

  // Keep course in sync when defaultCourse changes
  useEffect(() => {
    if (defaultCourse) setValues((v) => ({ ...v, course: defaultCourse }));
  }, [defaultCourse]);

  const set = (field: keyof FormValues) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const setRadio = (field: keyof FormValues) => (val: string) => {
    setValues((v) => ({ ...v, [field]: val }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot check
    if (values.website) return;

    const newErrors = validate(values);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      // Focus the first field that has an error. Radio groups don't have a
      // single `field-<name>` element — focus the first option instead.
      const firstErrorField = Object.keys(newErrors)[0] as keyof FormValues;
      const focusId =
        firstErrorField === 'role'
          ? `role-${ROLE_OPTIONS[0].value}`
          : firstErrorField === 'mode'
          ? `mode-${MODE_OPTIONS[0].value}`
          : `field-${firstErrorField}`;
      document.getElementById(focusId)?.focus();
      return;
    }

    setState('submitting');
    setSubmittedName(values.name.trim().split(' ')[0]);
    setSubmittedPhone(values.phone.replace(/\D/g, '').slice(-10));

    const endpoint = process.env.NEXT_PUBLIC_LEAD_ENDPOINT;

    if (!endpoint) {
      setState('error');
      return;
    }

    try {
      const utm = getUtm();
      const payload = {
        timestamp: new Date().toISOString(),
        name: values.name.trim(),
        phone: values.phone.replace(/\D/g, ''),
        email: values.email.trim(),
        course: values.course,
        role: values.role,
        city: values.city.trim(),
        mode: values.mode,
        message: values.message.trim(),
        page: pathname,
        utm_source: utm.utm_source ?? '',
        utm_medium: utm.utm_medium ?? '',
        utm_campaign: utm.utm_campaign ?? '',
        quiz_score: '',
      };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error('Server error');

      // Fire analytics events if IDs present
      if (typeof window !== 'undefined') {
        const w = window as Window & {
          gtag?: (...args: unknown[]) => void;
          fbq?: (...args: unknown[]) => void;
        };
        if (w.gtag) w.gtag('event', 'generate_lead', { event_category: 'engagement' });
        if (w.fbq) w.fbq('track', 'Lead');
      }

      setState('success');
      onSuccess?.();
    } catch {
      setState('error');
    }
  };

  if (state === 'success') {
    return (
      <div className="flex flex-col items-center text-center gap-5 py-4">
        <CheckCircle size={48} className="text-success" aria-hidden />
        <h3 className="type-h3 text-navy-700">
          Thank you, {submittedName}. You&apos;re on our list.
        </h3>
        <p className="type-body text-ink-muted max-w-sm">
          Our counsellor will call you on {submittedPhone} within one working day ({CONTACT.hoursShort}). Want a faster reply?
        </p>
        <Button
          variant="whatsapp"
          size="md"
          href={waLink(CONTACT.whatsappNumber, WA_MESSAGES.default)}
          external
        >
          <MessageCircle size={16} aria-hidden />
          Chat on WhatsApp now
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Enquiry form">
      <div className="space-y-5">
        {/* Heading */}
        <div>
          <h2 className="type-h3 text-navy-700">Talk to a counsellor. It&apos;s free.</h2>
          <p className="type-body text-ink-muted mt-1">
            Tell us a little about you. Our counsellor will call you within one working day.
          </p>
        </div>

        {/* Error state banner */}
        {state === 'error' && (
          <div role="alert" className="rounded-[var(--radius-sm)] bg-red-50 border border-error px-4 py-3 text-sm text-error">
            Something went wrong and your details didn&apos;t reach us. Please call{' '}
            <a href={CONTACT.phone1Tel} className="font-semibold underline">
              {CONTACT.phone1}
            </a>{' '}
            or message us on WhatsApp.
          </div>
        )}

        {/* Validation summary — announced on submit when any field fails */}
        {Object.keys(errors).length > 0 && (
          <div
            role="alert"
            className="rounded-[var(--radius-sm)] bg-red-50 border border-error px-4 py-3 text-sm text-error"
          >
            Please fix the {Object.keys(errors).length === 1 ? 'highlighted field' : `${Object.keys(errors).length} highlighted fields`} below.
          </div>
        )}

        {/* Honeypot — hidden from humans, visible to bots */}
        <div aria-hidden="true" className="absolute -top-[9999px] -left-[9999px] overflow-hidden" tabIndex={-1}>
          <label htmlFor="field-website">Website</label>
          <input
            id="field-website"
            type="text"
            name="website"
            value={values.website}
            onChange={set('website')}
            autoComplete="off"
            tabIndex={-1}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Input
          id="field-name"
          label="Full name"
          type="text"
          autoComplete="name"
          placeholder="e.g. Aarav Sharma"
          required
          value={values.name}
          onChange={set('name')}
          error={errors.name}
        />

        <div>
          <label htmlFor="field-phone" className="type-small font-medium text-ink block mb-1.5">
            Mobile number<span className="text-error ml-0.5" aria-hidden>*</span>
          </label>
          <div className="flex">
            <span className="inline-flex items-center h-12 px-3 border border-r-0 border-line-strong bg-canvas rounded-l-[var(--radius-sm)] type-small text-ink-muted select-none shrink-0">
              +91
            </span>
            <input
              id="field-phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="10-digit mobile number"
              required
              maxLength={10}
              value={values.phone}
              onChange={set('phone')}
              aria-describedby={errors.phone ? 'field-phone-error' : undefined}
              aria-invalid={errors.phone ? 'true' : undefined}
              className="h-12 flex-1 min-w-0 rounded-r-[var(--radius-sm)] border border-line-strong bg-surface px-4 text-base text-ink placeholder:text-ink-muted transition-colors duration-150 focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-200"
            />
          </div>
          {errors.phone && (
            <p id="field-phone-error" role="alert" className="type-small text-error mt-1.5">
              {errors.phone}
            </p>
          )}
        </div>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Input
          id="field-email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={values.email}
          onChange={set('email')}
          error={errors.email}
        />

        <Input
          id="field-city"
          label="City"
          type="text"
          autoComplete="address-level2"
          placeholder="e.g. Dehradun"
          value={values.city}
          onChange={set('city')}
        />

        </div>

        <Select
          id="field-course"
          label="I'm interested in"
          required
          placeholder="Choose a course…"
          options={courseOptions(defaultCourse)}
          value={values.course}
          onChange={set('course')}
          error={errors.course}
        />

        <RadioGroup
          legend="I am a"
          name="role"
          options={ROLE_OPTIONS}
          value={values.role}
          onChange={setRadio('role')}
          error={errors.role}
          required
        />

        <RadioGroup
          legend="Preferred mode"
          name="mode"
          options={MODE_OPTIONS}
          value={values.mode}
          onChange={setRadio('mode')}
        />

        <Textarea
          id="field-message"
          label="Anything you'd like to ask?"
          rows={3}
          placeholder="Your question (optional)"
          value={values.message}
          onChange={set('message')}
        />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={state === 'submitting'}
          disabled={state === 'submitting'}
          className="w-full"
        >
          Book Free Counselling
        </Button>

        <p className="type-small text-ink-muted text-center leading-relaxed">
          By submitting, you agree to be contacted by Future Wings Aviation Academy by phone or WhatsApp. We never share your details.
        </p>
      </div>
    </form>
  );
}
