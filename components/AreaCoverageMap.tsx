'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Clock3, MapPin, Navigation } from 'lucide-react';
import { serviceAreas } from '@/lib/site';

const mapPoints = [
  { slug: 'greater-manchester', x: 50, y: 49 },
  { slug: 'manchester', x: 52, y: 48 },
  { slug: 'salford', x: 45, y: 47 },
  { slug: 'stockport', x: 58, y: 61 },
  { slug: 'bolton', x: 34, y: 33 },
  { slug: 'oldham', x: 63, y: 35 },
  { slug: 'rochdale', x: 67, y: 27 },
  { slug: 'tameside', x: 66, y: 50 },
  { slug: 'altrincham', x: 41, y: 63 },
  { slug: 'wilmslow', x: 58, y: 74 },
  { slug: 'warrington', x: 25, y: 68 },
  { slug: 'st-helens', x: 17, y: 51 },
];

const brandRed = '#ef1010';
const brandGreen = '#007a33';
const brandBlack = '#050505';
const mapRoad = '#c6cec6';
const white = '#ffffff';

export function AreaCoverageMap() {
  const [activeSlug, setActiveSlug] = useState('manchester');
  const activeArea = serviceAreas.find((area) => area.slug === activeSlug) || serviceAreas[0];

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-brand">
      <div className="grid lg:grid-cols-[360px_1fr]">
        <aside className="border-b border-slate-200 bg-white p-4 lg:border-b-0 lg:border-r">
          <div className="mb-4 rounded-md bg-brand-green px-4 py-3 text-white">
            <p className="text-xs font-black uppercase tracking-wide text-brand-lime">Service map</p>
            <h3 className="mt-1 text-xl font-black tracking-tight">Areas we cover</h3>
          </div>
          <div className="grid max-h-[450px] gap-2 overflow-auto pr-1 sm:grid-cols-2 lg:grid-cols-1">
            {serviceAreas.map((area) => {
              const isActive = activeSlug === area.slug;

              return (
                <button
                  key={area.slug}
                  type="button"
                  onClick={() => setActiveSlug(area.slug)}
                  className={`flex min-h-12 items-center justify-between rounded-md border px-4 py-3 text-left text-sm font-black transition ${
                    isActive
                      ? 'border-brand-red bg-brand-red text-white shadow-action'
                      : 'border-slate-200 bg-white text-slate-950 hover:border-brand-green hover:bg-brand-grey'
                  }`}
                >
                  <span>{area.name}</span>
                  <MapPin className={`h-4 w-4 ${isActive ? 'text-white' : 'text-brand-green'}`} aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </aside>

        <div className="relative min-h-[560px] overflow-hidden bg-brand-grey">
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.045)_1px,transparent_1px),linear-gradient(0deg,rgba(0,0,0,0.045)_1px,transparent_1px)] bg-[size:64px_64px]" />
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 720 560" role="img" aria-label="Map of Greater Manchester and surrounding areas">
            <path d="M34 396 C132 327 251 309 380 314 C506 319 610 285 690 216" fill="none" stroke={white} strokeWidth="34" strokeLinecap="round" />
            <path d="M34 396 C132 327 251 309 380 314 C506 319 610 285 690 216" fill="none" stroke={mapRoad} strokeWidth="4" strokeLinecap="round" strokeDasharray="12 16" />
            <path d="M166 70 C218 161 247 253 232 501" fill="none" stroke={white} strokeWidth="28" strokeLinecap="round" />
            <path d="M166 70 C218 161 247 253 232 501" fill="none" stroke={mapRoad} strokeWidth="4" strokeLinecap="round" strokeDasharray="12 16" />
            <path d="M570 70 C500 173 472 288 512 520" fill="none" stroke={white} strokeWidth="28" strokeLinecap="round" />
            <path d="M570 70 C500 173 472 288 512 520" fill="none" stroke={mapRoad} strokeWidth="4" strokeLinecap="round" strokeDasharray="12 16" />
            <path d="M72 176 C210 238 368 232 655 150" fill="none" stroke={white} strokeWidth="24" strokeLinecap="round" />
            <path d="M72 176 C210 238 368 232 655 150" fill="none" stroke={mapRoad} strokeWidth="3" strokeLinecap="round" strokeDasharray="10 14" />
            <circle cx="360" cy="280" r="178" fill={brandGreen} opacity="0.1" stroke={brandGreen} strokeWidth="4" />
            <circle cx="360" cy="280" r="88" fill={brandRed} opacity="0.08" stroke={brandRed} strokeWidth="3" />

            {mapPoints.map((point) => {
              const area = serviceAreas.find((item) => item.slug === point.slug);
              const isActive = activeSlug === point.slug;
              const x = point.x * 7.2;
              const y = point.y * 5.6;

              if (!area) return null;

              return (
                <g
                  key={point.slug}
                  transform={`translate(${x} ${y})`}
                  className="cursor-pointer"
                  onClick={() => setActiveSlug(point.slug)}
                >
                  {isActive && <circle r="30" fill={brandRed} opacity="0.18" />}
                  <path
                    d="M0-24c-13.3 0-24 10.7-24 24 0 18 24 42 24 42S24 18 24 0C24-13.3 13.3-24 0-24z"
                    fill={isActive ? brandRed : brandGreen}
                    stroke={white}
                    strokeWidth="4"
                  />
                  <circle r="7" fill={white} />
                  {isActive && (
                    <g transform="translate(18 -46)">
                      <rect x="0" y="0" width={Math.max(96, area.name.length * 9 + 26)} height="34" rx="7" fill={white} stroke={brandRed} strokeWidth="2" />
                      <text x="13" y="22" fontSize="15" fontWeight="900" fill={brandBlack}>
                        {area.name}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>

          <div className="absolute left-4 top-4 rounded-md border border-slate-200 bg-white px-4 py-3 shadow-brand">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wide text-brand-green">
              <Navigation className="h-4 w-4" aria-hidden="true" />
              Greater Manchester
            </div>
          </div>

          <div className="absolute bottom-4 left-4 right-4 rounded-lg border border-slate-200 bg-white/95 p-4 shadow-brand backdrop-blur">
            <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
              <div>
                <p className="text-xs font-black uppercase tracking-wide text-brand-green">Highlighted Area</p>
                <h3 className="mt-1 text-2xl font-black tracking-tight text-slate-950">{activeArea.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{activeArea.intro}</p>
              </div>
              <div className="flex flex-col gap-2 sm:items-end">
                <div className="inline-flex items-center gap-2 rounded-md bg-brand-grey px-3 py-2 text-xs font-black uppercase tracking-wide text-brand-green">
                  <Clock3 className="h-4 w-4" aria-hidden="true" />
                  30 min where available
                </div>
                <Link href={`/areas/${activeArea.slug}`} className="inline-flex min-h-11 items-center justify-center rounded-md bg-brand-red px-4 text-sm font-black uppercase tracking-wide text-white transition hover:bg-brand-redDark">
                  View {activeArea.name}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
