import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Banknote,
  Building2,
  CheckCircle2,
  Clock3,
  Frown,
  Hammer,
  Home,
  MessageCircle,
  Phone,
  Recycle,
  Smile,
  Star,
  Timer,
  Truck,
} from 'lucide-react';
import { AreaCoverageMap } from '@/components/AreaCoverageMap';
import { Header } from '@/components/Header';
import { LocalSeoBanner } from '@/components/LocalSeoBanner';
import { QuoteForm } from '@/components/QuoteForm';
import { Reveal } from '@/components/Reveal';
import { faqs, pricing, primaryKeywords, processSteps, reviews, serviceAreas, services, site, trustMetrics } from '@/lib/site';

const serviceIcons = [Truck, Recycle, Home, Home, Hammer, Building2, Timer];

const beforeAfterJobs = [
  {
    title: 'Garage and garden clearance',
    image: '/images/before-after-clearance.jpg',
    alt: 'Before and after garage and garden rubbish clearance',
  },
  {
    title: 'Commercial unit clearance',
    image: '/images/before-after-commercial.jpg',
    alt: 'Before and after commercial trade waste clearance',
  },
  {
    title: 'House clearance',
    image: '/images/before-after-house.jpg',
    alt: 'Before and after house clearance',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      name: site.name,
      url: site.url,
      inLanguage: 'en-GB',
    },
    {
      '@type': 'LocalBusiness',
      '@id': `${site.url}/#localbusiness`,
      name: site.name,
      url: site.url,
      description:
        'Same-day waste removal, rubbish clearance, house clearance, garden waste and commercial waste collection across Greater Manchester.',
      image: `${site.url}/images/hero-white-sprinter-logo.jpg`,
      logo: `${site.url}/logo.svg`,
      telephone: site.phoneInternational,
      email: site.email,
      priceRange: '£',
      openingHours: 'Mo-Su 00:00-23:59',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: site.phoneInternational,
        contactType: 'customer service',
        areaServed: 'GB',
        availableLanguage: 'English',
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: site.baseLocation,
        addressRegion: site.region,
        addressCountry: 'GB',
      },
      knowsAbout: primaryKeywords,
      areaServed: serviceAreas.map((area) => ({
        '@type': 'City',
        name: area.name,
      })),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Greater Manchester waste removal services',
        itemListElement: services.map((service) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: `${service.title} Greater Manchester`,
            serviceType: service.title,
            areaServed: site.region,
            provider: {
              '@id': `${site.url}/#localbusiness`,
            },
          },
        })),
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${site.url}/#faq`,
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <main className="overflow-x-hidden bg-white text-slate-950">
      <Header />
      <section className="relative min-h-[690px] overflow-hidden bg-black text-white">
        <Image
          src="/images/hero-white-sprinter-logo.jpg"
          alt="Same-day waste removal van collecting rubbish in a Greater Manchester residential street"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.72)_44%,rgba(0,0,0,0.3)_100%)]" />
        <div className="relative z-10 mx-auto grid min-h-[690px] max-w-7xl items-center gap-8 px-4 pb-10 pt-24 sm:px-6 lg:grid-cols-[1.04fr_0.76fr] lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-3 rounded-lg border border-slate-200/40 bg-white/8 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-100 backdrop-blur">
                <Clock3 className="h-4 w-4 text-brand-green" aria-hidden="true" />
                Response within 30 mins • 5 Same-day slots left
              </div>
              <h1 className="max-w-4xl text-5xl font-black leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
                Same-Day Waste Removal Across <span className="text-brand-green">Greater Manchester</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-100">
                Professional same-day rubbish clearance serving Manchester, Warrington, Altrincham, Stockport and surrounding areas. Licensed, insured, all labour included.
              </p>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-200">
                Conversion-led local landing page copy, designed to drive fast calls, same-day bookings and instant relief from clutter.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a href={site.phoneHref} className="cta-pulse animate-soft-pop inline-flex min-h-16 items-center justify-center gap-2 rounded-lg bg-brand-red px-8 py-5 text-base font-semibold uppercase tracking-wide text-white transition hover:bg-brand-redDark">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  Call Now
                </a>
                <Link href="#quote" className="cta-pulse animate-soft-pop inline-flex min-h-16 items-center justify-center gap-2 rounded-lg border-2 border-white bg-white/10 px-8 py-5 text-base font-semibold uppercase tracking-wide text-white transition hover:bg-white/20">
                  <span>Get a Quote</span>
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </div>
              <div className="mt-10 grid max-w-2xl gap-2 sm:grid-cols-2 text-sm text-slate-200">
                {['Licensed & insured', 'Fast response times', 'All labour included', 'Clear pricing upfront'].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:justify-self-end">
            <div id="quote" className="max-w-xl">
              <div className="mb-3 rounded-md bg-black/70 p-4 backdrop-blur">
                <p className="text-xs font-black uppercase tracking-wide text-brand-lime">Free quote request</p>
                <p className="mt-1 text-sm text-slate-200">Send photos on WhatsApp for the fastest price. Same-day slots available across Manchester.</p>
              </div>
              <QuoteForm />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 text-slate-950">
        <div className="mx-auto grid max-w-7xl gap-3 px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-5 lg:px-8">
          {trustMetrics.map((metric, index) => (
            <div key={metric.label} className="stat-card rounded-lg border border-slate-200 bg-white px-4 py-5 text-center">
              <p className={`text-3xl font-black ${index === 2 || index === 3 ? 'text-brand-green' : 'text-brand-red'}`}>{metric.value}</p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-slate-600">{metric.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="bg-white py-12 sm:py-14 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <Reveal>
              <p className="section-kicker text-brand-green">Services Across Greater Manchester</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">
                Every type of waste removal for every Manchester location.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base leading-8 text-slate-600">
                Serving Manchester, Altrincham, Stockport, Salford, Warrington, Bolton, Oldham, Rochdale and Tameside. House clearance, garden waste, commercial removal, and more.
              </p>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => {
              const Icon = serviceIcons[index] || Truck;
              return (
                <Reveal key={service.slug} delay={index * 0.03}>
                  <article className="group h-full rounded-lg border-2 border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-brand-red hover:shadow-brand">
                    <Icon className={`mb-5 h-11 w-11 stroke-[2.4] ${index === 0 || index === 4 ? 'text-brand-red' : 'text-brand-green'}`} aria-hidden="true" />
                    <h3 className="text-xl font-black tracking-tight text-slate-950">{service.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{service.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-12 text-slate-950 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="section-kicker text-brand-red">Before and after clearances</p>
            <h2 className="mt-3 max-w-4xl text-3xl font-black tracking-tight sm:text-5xl">From stressed and messy to cleared and ready.</h2>
            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600">
              Red marks the problem and green shows the result. Send photos, get a fast quote, and let our team convert chaos into a clean space today.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {beforeAfterJobs.map((job, index) => (
              <Reveal key={job.title} delay={index * 0.05}>
                <article className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-brand">
                  <div className="relative aspect-[5/4] bg-slate-100 sm:aspect-[4/3] lg:aspect-[3/2]">
                    <Image
                      src={job.image}
                      alt={job.alt}
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      className="object-contain"
                    />
                    <div className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-md bg-brand-red px-3 py-2 text-xs font-black uppercase tracking-wide text-white">
                      <Frown className="h-4 w-4" aria-hidden="true" />
                      Before
                    </div>
                    <div className="absolute right-3 top-3 inline-flex items-center gap-2 rounded-md bg-brand-green px-3 py-2 text-xs font-black uppercase tracking-wide text-white">
                      After
                      <Smile className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 border-t border-slate-100 text-center text-xs font-black uppercase tracking-wide">
                    <div className="bg-brand-red/10 px-3 py-3 text-brand-red">Problem</div>
                    <div className="bg-brand-green/10 px-3 py-3 text-brand-green">Cleared</div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-xl font-black tracking-tight">{job.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">Fast clearance, all loading included, final price confirmed before work starts.</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-12 text-slate-950 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="section-kicker text-brand-green">How It Works</p>
            <h2 className="mt-3 max-w-4xl text-3xl font-black tracking-tight sm:text-5xl">
              Three steps to cleared property across Greater Manchester.
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-600 max-w-2xl">
              Same-day slots filling fast this week. Book yours before 3pm for afternoon collection.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {processSteps.slice(0, 3).map((step, index) => (
              <Reveal key={step.title} delay={index * 0.04}>
                <article className="h-full rounded-lg border border-slate-200 bg-brand-grey p-5 text-slate-950 shadow-sm">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-md bg-brand-lime text-xl font-black text-black">{index + 1}</div>
                  <h3 className="text-xl font-black tracking-tight">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{step.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="bg-slate-50 py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <Reveal>
              <p className="section-kicker">Phone quote</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">Pricing is handled on the call, properly and quickly.</h2>
              <p className="mt-5 text-base leading-8 text-slate-600">
                Every clearance is different. Volume, access and waste type decide the quote, so call or WhatsApp photos and we will give you a clear next step with no surprises.
              </p>
              <div className="mt-6 rounded-lg border border-brand-green/20 bg-white p-5">
                <div className="flex items-center gap-3 text-sm font-black text-slate-950">
                  <Banknote className="h-5 w-5 text-brand-green" aria-hidden="true" />
                  Call first, confirm before loading
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">Free estimates, seven days a week, with useful rates for landlords, agents and repeat business jobs.</p>
              </div>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {pricing.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.04}>
                  <article className="h-full rounded-lg border border-slate-200 bg-white p-5 text-slate-950 shadow-sm">
                    <p className="text-xs font-black uppercase tracking-wide text-brand-red">{item.eyebrow}</p>
                    <h3 className="mt-2 text-2xl font-black tracking-tight">{item.title}</h3>
                    <ul className="mt-5 space-y-3">
                      {item.details.map((detail) => (
                        <li key={detail} className="flex gap-3 text-sm leading-6 text-slate-600">
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" aria-hidden="true" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="areas" className="bg-white py-12 sm:py-14 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="section-kicker text-brand-green">Coverage Map</p>
            <h2 className="mt-3 max-w-4xl text-3xl font-black tracking-tight sm:text-5xl">
              Same-day waste removal across 12+ Greater Manchester towns.
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600">
              We operate across Greater Manchester with a 30-minute average response time. Service areas include: Manchester, Altrincham, Stockport, Salford, Warrington, Bolton, Oldham, Rochdale, Tameside, Wilmslow, and St Helens.
            </p>
          </Reveal>
          <div className="mt-10">
            <AreaCoverageMap />
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-12 text-slate-950 sm:py-14 border-t border-slate-200">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <Reveal>
            <p className="section-kicker text-brand-green">Why Manchester Chooses Us</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">Trusted by local homeowners, landlords and businesses.</h2>
            <p className="mt-5 text-base leading-8 text-slate-600">Operating across Manchester for over a decade with consistent 5-star ratings and same-day availability across the region.</p>
          </Reveal>
          <div className="grid gap-4">
            {reviews.map((review, index) => (
              <Reveal key={review.name} delay={index * 0.05}>
                <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="mb-3 flex gap-1 text-brand-red" aria-label="5 star review">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star key={starIndex} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="text-base leading-7 text-slate-700">"{review.text}"</p>
                  <p className="mt-4 text-sm font-black uppercase tracking-wide text-brand-green">
                    {review.name}, {review.location}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <Reveal>
            <p className="section-kicker">Frequently asked questions</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">Manchester waste removal answers that help people book fast.</h2>
          </Reveal>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="group rounded-lg border border-slate-200 bg-slate-50 p-5">
                <summary className="cursor-pointer list-none text-base font-black text-slate-950">
                  <span className="flex items-center justify-between gap-4">
                    {faq.question}
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-slate-950 text-brand-red transition group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-7 text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 text-slate-950 sm:py-20 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-brand-green">Book This Week</p>
                <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
                  Same-Day Slots Across Greater Manchester
                </h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
                  Call now to reserve your same-day waste removal appointment. Fast response times and competitive quotes across Manchester, Stockport, Altrincham and all surrounding areas.
                </p>
                <p className="mt-4 max-w-2xl text-sm font-semibold uppercase tracking-wide text-brand-green">
                  Conversion-first local page structure built from the playbook of hundreds of high-performing service websites.
                </p>
                <div className="mt-8 space-y-3 text-sm font-semibold text-slate-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-brand-green" aria-hidden="true" />
                    Average 30-minute response time
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-brand-green" aria-hidden="true" />
                    Available 24/7 across all postcodes
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-brand-green" aria-hidden="true" />
                    Free estimates, clear pricing
                  </div>
                </div>
              </div>
              <Reveal delay={0.1} className="lg:flex lg:flex-col lg:gap-3">
                <a href={site.phoneHref} className="cta-pulse animate-soft-pop inline-flex min-h-16 items-center justify-center gap-2 rounded-lg bg-brand-red px-8 py-5 text-base font-semibold uppercase tracking-wide text-white transition hover:bg-brand-redDark">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  Call Now
                </a>
                <Link href="#quote" className="cta-pulse animate-soft-pop inline-flex min-h-16 items-center justify-center gap-2 rounded-lg border-2 border-brand-green bg-brand-green/5 px-6 py-4 text-base font-semibold uppercase tracking-wide text-brand-green transition hover:bg-brand-green hover:text-white">
                  <span>Book Your Slot</span>
                </Link>
              </Reveal>
            </div>
          </Reveal>
        </div>
      </section>

      <LocalSeoBanner />

      <footer className="bg-slate-950 pb-24 pt-14 text-white sm:pb-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.3fr_0.8fr_1fr] lg:px-8">
          <div>
            <Link href="/" className="inline-flex">
              <Image
                src="/logo-horizontal.svg"
                alt="247 Fast Waste Removal"
                width={276}
                height={78}
                className="h-16 w-auto rounded-md bg-white px-2 py-1"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
              Fast, low-cost rubbish removal and same-day waste collection across Greater Manchester. Licensed waste carrier wording, all labour included and no skip required.
            </p>
            <p className="mt-4 max-w-sm text-xs leading-6 text-slate-400">
              Conversion-focused landing page design and persuasive call-to-action copy built to convert the next visitor into a booked same-day job.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-black uppercase tracking-wide text-brand-lime">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>
                <a href={site.phoneHref} className="hover:text-brand-lime">{site.phoneDisplay}</a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-brand-lime">{site.email}</a>
              </li>
              <li>{site.hours}</li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-black uppercase tracking-wide text-brand-lime">Services</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              {services.slice(0, 6).map((service) => (
                <li key={service.slug}>{service.title}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 px-4 pt-6 text-xs leading-6 text-slate-500 sm:px-6 lg:px-8">
          <p>Final pricing is confirmed on arrival before work begins. Waste is taken to authorised disposal and recycling facilities.</p>
        </div>
      </footer>

      <a
        href={site.whatsapp}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-24 right-4 z-50 hidden h-14 w-14 items-center justify-center rounded-md bg-brand-green text-white shadow-brand transition hover:scale-105 hover:bg-brand-greenDark sm:inline-flex"
        aria-label="WhatsApp 247FastWasteRemoval"
      >
        <MessageCircle className="h-7 w-7" aria-hidden="true" />
      </a>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white px-3 py-3 text-slate-950 sm:hidden">
        <div className="mx-auto flex max-w-lg gap-3">
          <a href={site.phoneHref} className="cta-pulse flex-1 inline-flex min-h-14 items-center justify-center gap-2 rounded-lg bg-brand-red px-4 text-sm font-semibold uppercase text-white transition hover:bg-brand-redDark">
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call Now
          </a>
          <Link href="#quote" className="cta-pulse flex-1 inline-flex min-h-14 items-center justify-center gap-2 rounded-lg border-2 border-brand-green bg-white px-4 text-sm font-semibold uppercase text-brand-green transition hover:bg-brand-green/5">
            Quote
          </Link>
        </div>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
