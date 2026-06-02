import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, MapPin, MessageCircle, Phone, ShieldCheck, Truck } from 'lucide-react';
import { QuoteForm } from '@/components/QuoteForm';
import { faqs, processSteps, serviceAreas, services, site } from '@/lib/site';

type AreaPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

function getArea(slug: string) {
  return serviceAreas.find((area) => area.slug === slug);
}

export function generateStaticParams() {
  return serviceAreas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: AreaPageProps): Promise<Metadata> {
  const { slug } = await params;
  const area = getArea(slug);

  if (!area) {
    return {};
  }

  const title = `${area.name} Waste Removal | Same-Day Rubbish Clearance`;
  const description = `${site.name} provides same-day waste removal, rubbish clearance, house clearance, garden waste removal and commercial waste services in ${area.name}. Call ${site.phoneDisplay}.`;

  return {
    title,
    description,
    keywords: [
      `Waste Removal ${area.name}`,
      `Rubbish Removal ${area.name}`,
      `House Clearance ${area.name}`,
      `Same Day Waste Removal ${area.name}`,
      `Garden Waste Removal ${area.name}`,
      `Commercial Waste Removal ${area.name}`,
    ],
    alternates: {
      canonical: `${site.url}/areas/${area.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `${site.url}/areas/${area.slug}`,
      images: ['/images/hero-white-sprinter-logo.jpg'],
    },
  };
}

export default async function AreaPage({ params }: AreaPageProps) {
  const { slug } = await params;
  const area = getArea(slug);

  if (!area) {
    notFound();
  }

  const nearbyAreas = serviceAreas.filter((item) => item.slug !== area.slug).slice(0, 8);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: site.url,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: `${area.name} Waste Removal`,
            item: `${site.url}/areas/${area.slug}`,
          },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${site.url}/areas/${area.slug}#service`,
        name: `Same-Day Waste Removal ${area.name}`,
        description: area.intro,
        provider: {
          '@type': 'LocalBusiness',
          '@id': `${site.url}/#localbusiness`,
          name: site.name,
          telephone: site.phoneInternational,
          url: site.url,
        },
        areaServed: {
          '@type': 'City',
          name: area.name,
        },
        serviceType: [
          `Waste Removal ${area.name}`,
          `Rubbish Removal ${area.name}`,
          `House Clearance ${area.name}`,
          `Garden Waste Removal ${area.name}`,
          `Commercial Waste Removal ${area.name}`,
        ],
      },
    ],
  };

  return (
    <main className="bg-white text-slate-950">
      <section className="bg-slate-950 pb-16 pt-6 text-white sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-slate-300 transition hover:text-brand-lime">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back home
            </Link>
            <a href={site.phoneHref} className="cta-pulse inline-flex min-h-12 items-center gap-2 rounded-md bg-brand-red px-5 text-sm font-black text-white shadow-action transition hover:bg-brand-redDark">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {site.phoneDisplay}
            </a>
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-[1.05fr_0.85fr] lg:items-center">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-md bg-brand-green px-3 py-2 text-xs font-black uppercase tracking-wide text-white">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {area.name} local rubbish clearance
              </div>
              <h1 className="max-w-4xl text-4xl font-black leading-tight tracking-tight sm:text-6xl">
                {area.headline}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{area.intro}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={site.phoneHref} className="cta-pulse inline-flex min-h-16 items-center justify-center gap-2 rounded-md bg-brand-red px-8 py-5 text-base font-black uppercase tracking-wide text-white shadow-action transition hover:bg-brand-redDark">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  Call Now - Get It Gone
                </a>
                <a href={site.whatsapp} target="_blank" rel="noreferrer" className="inline-flex min-h-16 items-center justify-center gap-2 rounded-md bg-brand-green px-8 py-5 text-base font-black uppercase tracking-wide text-white transition hover:bg-brand-greenDark">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  WhatsApp Photos
                </a>
              </div>
            </div>

            <div className="text-slate-950">
              <div className="mb-3 rounded-lg bg-black/70 p-4 text-white">
                <p className="text-xs font-black uppercase tracking-wide text-brand-lime">Free {area.name} quote</p>
                <h2 className="mt-2 text-2xl font-black tracking-tight">Need rubbish gone today?</h2>
                <p className="mt-2 text-sm leading-6 text-slate-300">Send details now for a fast quote. Photos help us confirm price and availability.</p>
              </div>
              <div className="mt-5">
                <QuoteForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-green py-10 text-white">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            'Same-day collection where available',
            'Arriving within 30 minutes',
            'No skip required',
            'All lifting and loading included',
          ].map((item) => (
            <div key={item} className="flex items-center gap-3 rounded-lg bg-white p-4 text-sm font-black text-slate-950">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-green" aria-hidden="true" />
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="py-12 sm:py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="section-kicker">Local services</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">
              Waste removal services in {area.name} for homes, landlords and businesses.
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-600">
              Book fast rubbish removal in {area.name} for man and van jobs, bags, house clearance, trade waste, business waste and event clear-ups.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {services.slice(0, 8).map((service) => (
              <article key={service.slug} className="rounded-lg border border-slate-200 bg-slate-50 p-5">
                <Truck className="mb-4 h-8 w-8 text-brand-red" aria-hidden="true" />
                <h3 className="text-lg font-black tracking-tight">{service.title} {area.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-12 text-slate-950 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <p className="section-kicker">Simple booking process</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">Book a {area.name} clearance in minutes.</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {processSteps.map((step, index) => (
                <article key={step.title} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="mb-4 grid h-11 w-11 place-items-center rounded-md bg-brand-lime text-lg font-black text-black">{index + 1}</div>
                  <h3 className="text-xl font-black tracking-tight">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
          <div>
            <p className="section-kicker">Why choose us</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">Fast, low-cost rubbish removal in {area.name}.</h2>
            <div className="mt-8 grid gap-4">
              {[
                ['Licensed carrier process', 'Waste is handled through authorised recycling and disposal routes.'],
                ['Photos help us quote', 'Send a quick photo for a faster, more accurate estimate.'],
                ['No heavy lifting for you', 'Our team collects from inside, outside, gardens, garages and commercial sites.'],
              ].map(([title, text]) => (
                <div key={title} className="rounded-lg border border-slate-200 bg-slate-50 p-5">
                  <ShieldCheck className="mb-4 h-6 w-6 text-brand-black" aria-hidden="true" />
                  <h3 className="text-lg font-black tracking-tight">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="section-kicker">Nearby coverage</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight">Also covering surrounding areas.</h2>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {nearbyAreas.map((nearby) => (
                <Link key={nearby.slug} href={`/areas/${nearby.slug}`} className="group flex items-center justify-between rounded-md border border-slate-200 bg-white px-4 py-3 text-sm font-black transition hover:border-brand-red hover:bg-brand-red hover:text-white">
                  {nearby.name}
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              ))}
            </div>
            <div className="mt-6 rounded-lg bg-brand-green p-5 text-white">
              <p className="text-sm font-black uppercase tracking-wide text-brand-lime">Call {site.phoneDisplay}</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                For same-day waste removal in {area.name}, call early to secure the fastest local collection slot.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-100 py-12 sm:py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="section-kicker">{area.name} FAQs</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight">Questions about rubbish removal in {area.name}.</h2>
          </div>
          <div className="space-y-3">
            {faqs.slice(0, 5).map((faq) => (
              <details key={faq.question} className="rounded-lg border border-slate-200 bg-white p-5">
                <summary className="cursor-pointer text-base font-black text-slate-950">{faq.question.replace('Manchester', area.name)}</summary>
                <p className="mt-3 text-sm leading-7 text-slate-600">{faq.answer.replace(/Manchester/g, area.name)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-12 text-slate-950 sm:py-14">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8">
          <div>
            <h2 className="text-3xl font-black tracking-tight sm:text-5xl">Need waste removal in {area.name} today?</h2>
            <p className="mt-3 text-base font-semibold text-slate-600">Call now or WhatsApp photos for a fast quote and same-day collection availability.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={site.phoneHref} className="cta-pulse inline-flex min-h-16 items-center justify-center gap-2 rounded-md bg-brand-red px-6 py-4 text-base font-black uppercase tracking-wide text-white shadow-action">
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call Now
            </a>
            <a href={site.whatsapp} target="_blank" rel="noreferrer" className="inline-flex min-h-16 items-center justify-center gap-2 rounded-md bg-brand-green px-6 py-4 text-base font-black uppercase tracking-wide text-white transition hover:bg-brand-greenDark">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
