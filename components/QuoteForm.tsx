'use client';

import { FormEvent, useState } from 'react';
import { Mail, MessageCircle, Send } from 'lucide-react';
import { site } from '@/lib/site';

const services = [
  'Man & Van',
  'Clearance',
  'Bins & Bags',
  'House Clearance',
  'Trade Waste',
  'Business Waste',
  'Event Management',
];

export function QuoteForm() {
  const [emailHref, setEmailHref] = useState(`mailto:${site.email}`);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') || '');
    const phone = String(form.get('phone') || '');
    const postcode = String(form.get('postcode') || '');
    const service = String(form.get('service') || '');
    const message = String(form.get('message') || '');

    const body = [
      `New quote request for ${site.name}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Area/Postcode: ${postcode}`,
      `Service: ${service}`,
      `Details: ${message}`,
    ].join('\n');

    setEmailHref(`mailto:${site.email}?subject=${encodeURIComponent('Waste removal quote request')}&body=${encodeURIComponent(body)}`);
    window.open(`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(body)}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border border-white/10 bg-white p-4 shadow-brand sm:p-5">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-slate-900">
          Name
          <input
            name="name"
            required
            className="h-12 rounded-md border border-slate-200 bg-slate-50 px-3 text-sm outline-none ring-brand-red/40 transition focus:border-brand-red focus:ring-4"
            placeholder="Your name"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-slate-900">
          Phone
          <input
            name="phone"
            required
            inputMode="tel"
            className="h-12 rounded-md border border-slate-200 bg-slate-50 px-3 text-sm outline-none ring-brand-red/40 transition focus:border-brand-red focus:ring-4"
            placeholder="Mobile number"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-slate-900">
          Area or postcode
          <input
            name="postcode"
            required
            className="h-12 rounded-md border border-slate-200 bg-slate-50 px-3 text-sm outline-none ring-brand-red/40 transition focus:border-brand-red focus:ring-4"
            placeholder="Manchester, M1..."
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-slate-900">
          Service
          <select
            name="service"
            className="h-12 rounded-md border border-slate-200 bg-slate-50 px-3 text-sm outline-none ring-brand-red/40 transition focus:border-brand-red focus:ring-4"
            defaultValue="Man & Van"
          >
            {services.map((service) => (
              <option key={service}>{service}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="mt-3 grid gap-2 text-sm font-semibold text-slate-900">
        What needs removing?
        <textarea
          name="message"
          rows={4}
          className="rounded-md border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none ring-brand-red/40 transition focus:border-brand-red focus:ring-4"
          placeholder="Tell us the items, access and when you need it collected. Photos help us quote accurately."
        />
      </label>
      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
        <button
          type="submit"
          className="cta-pulse animate-soft-pop inline-flex min-h-14 items-center justify-center gap-2 rounded-md bg-brand-red px-6 py-4 text-sm font-black uppercase tracking-wide text-white shadow-action transition hover:bg-brand-redDark"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Send Fast WhatsApp Quote
        </button>
        <a
          href={emailHref}
          className="inline-flex min-h-14 items-center justify-center gap-2 rounded-md border border-brand-green px-5 py-3 text-sm font-black uppercase tracking-wide text-brand-green transition hover:bg-brand-green hover:text-white"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          Email
        </a>
      </div>
      <p className="mt-3 flex items-start gap-2 text-xs leading-5 text-slate-500">
        <Send className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-green" aria-hidden="true" />
        Send photos by WhatsApp after submitting for the fastest, most accurate same-day waste removal quote.
      </p>
    </form>
  );
}
