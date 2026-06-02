'use client';

import Link from 'next/link';
import { ChevronDown, MapPin } from 'lucide-react';
import { Reveal } from './Reveal';
import { serviceAreas } from '@/lib/site';

const priorityAreas = serviceAreas.filter((area) => area.slug !== 'greater-manchester');

export function LocalSeoBanner() {
  return (
    <section className="border-t border-slate-200 bg-white py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <details className="group rounded-lg border border-slate-200 bg-slate-50 px-4 py-4 sm:px-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
              <span className="flex min-w-0 items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-brand-green text-white">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-black uppercase tracking-wide text-brand-green">Greater Manchester coverage</span>
                  <span className="mt-1 block text-sm leading-6 text-slate-600">
                    Manchester, Stockport, Salford, Altrincham, Warrington and nearby areas—ready for fast quotes and same-day collection.
                  </span>
                </span>
              </span>
              <ChevronDown className="h-5 w-5 shrink-0 text-brand-red transition group-open:rotate-180" aria-hidden="true" />
            </summary>

            <div className="mt-4 border-t border-slate-200 pt-4">
              <p className="max-w-3xl text-sm leading-6 text-slate-600">
                Our Manchester-based waste removal team covers homes, landlords, businesses and urgent clearances across the region, with fast quotes and same-day slots where available.
              </p>
              <nav className="mt-4 flex flex-wrap gap-2" aria-label="Local waste removal areas">
                {priorityAreas.map((area) => (
                  <Link
                    key={area.slug}
                    href={`/areas/${area.slug}`}
                    className="rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-black uppercase tracking-wide text-slate-600 transition hover:border-brand-green hover:text-brand-green"
                    aria-label={`Waste removal in ${area.name}`}
                  >
                    {area.name}
                  </Link>
                ))}
              </nav>
            </div>
          </details>
        </Reveal>
      </div>
    </section>
  );
}
