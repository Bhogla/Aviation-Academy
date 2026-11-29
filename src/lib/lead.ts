'use client';

import { getUtm } from '@/lib/utm';

export interface LeadInput {
  name: string;
  phone: string;
  email?: string;
  course?: string;
  role?: string;
  city?: string;
  mode?: string;
  message?: string;
  page: string;
  quiz_score?: string;
}

/** Post a lead to NEXT_PUBLIC_LEAD_ENDPOINT. Resolves to false if no endpoint or the request fails. */
export async function submitLead(input: LeadInput): Promise<boolean> {
  const endpoint = process.env.NEXT_PUBLIC_LEAD_ENDPOINT;
  if (!endpoint) return false;
  const utm = getUtm();
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        timestamp: new Date().toISOString(),
        email: '',
        course: '',
        role: '',
        city: '',
        mode: '',
        message: '',
        quiz_score: '',
        ...input,
        utm_source: utm.utm_source ?? '',
        utm_medium: utm.utm_medium ?? '',
        utm_campaign: utm.utm_campaign ?? '',
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
