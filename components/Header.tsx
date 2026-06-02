'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Clock3, Phone } from 'lucide-react';
import { site } from '@/lib/site';

const navItems = [
  { href: '#services', label: 'Services' },
  { href: '#areas', label: 'Areas' },
  { href: '#pricing', label: 'Quote' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-slate-200 bg-white/95 shadow-brand backdrop-blur' : 'border-b border-white/10 bg-black/35 backdrop-blur'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center" aria-label="247FastWasteRemoval home">
          <Image
            src="/logo-horizontal.svg"
            alt="247 Fast Waste Removal"
            width={238}
            height={68}
            priority
            className={`h-12 w-auto rounded-md bg-white px-2 py-1 transition ${scrolled ? 'shadow-sm' : ''}`}
          />
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-black uppercase tracking-wide transition ${
                scrolled ? 'text-slate-700 hover:text-brand-red' : 'text-white/85 hover:text-brand-lime'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div
            className={`hidden items-center gap-2 rounded-md px-3 py-2 text-xs font-black uppercase tracking-wide md:inline-flex ${
              scrolled ? 'bg-brand-grey text-brand-green' : 'bg-white/10 text-brand-lime'
            }`}
          >
            <Clock3 className="h-4 w-4" aria-hidden="true" />
            Available Now
          </div>
          <a
            href={site.phoneHref}
            className="cta-pulse inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-brand-red px-4 text-sm font-black uppercase tracking-wide text-white shadow-action transition hover:bg-brand-redDark sm:px-5"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{site.phoneDisplay}</span>
            <span className="sm:hidden">Call</span>
          </a>
        </div>
      </div>
    </header>
  );
}
