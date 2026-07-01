'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ORG, NAV } from '@/lib/content';

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled ? 'bg-cream/95 shadow-card backdrop-blur' : 'bg-cream'
      }`}
    >
      <div className="container-mh flex items-center justify-between gap-4 px-5 md:px-8 h-20">
        <Link href="/" className="flex items-center gap-3" aria-label={`${ORG.name} home`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={ORG.logo}
            alt={ORG.name}
            className="h-11 w-auto"
            onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextElementSibling.style.display = 'flex'; }}
          />
          <span className="hidden h-11 items-center font-heading text-2xl font-semibold text-plum">
            {ORG.name}
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {NAV.map((item) => {
            const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  active ? 'text-plum bg-pink-blush' : 'text-ink/80 hover:text-plum hover:bg-pink-blush/60'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/donate" className="hidden sm:inline-flex btn-pink !px-6 !py-3 text-sm">
            Donate
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full text-plum hover:bg-pink-blush"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="lg:hidden border-t border-plum/10 bg-cream px-5 pb-6 pt-2" aria-label="Mobile navigation">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-xl px-4 py-3 text-base font-semibold text-ink/85 hover:bg-pink-blush hover:text-plum"
            >
              {item.label}
            </Link>
          ))}
          <Link href="/donate" className="btn-pink mt-3 w-full">Donate</Link>
        </nav>
      )}
    </header>
  );
}
