import Link from 'next/link';
import { ORG, NAV, SEO_LANDERS, NEWSLETTER } from '@/lib/content';
import NewsletterSignup from '@/components/NewsletterSignup';

export default function SiteFooter() {
  return (
    <footer className="mt-auto">
      {/* Newsletter band */}
      <section className="bg-pink-blush">
        <div className="container-mh px-5 md:px-8 py-14 grid gap-8 lg:grid-cols-[1fr,1.1fr] lg:items-center">
          <div>
            <h2 className="font-heading text-2xl md:text-3xl font-semibold text-plum-dark">
              {NEWSLETTER.heading}
            </h2>
            <p className="mt-2 text-muted max-w-md">{NEWSLETTER.body}</p>
          </div>
          <NewsletterSignup variant="light" />
        </div>
      </section>

      {/* Main footer */}
      <div className="bg-plum-deep text-white">
        <div className="container-mh px-5 md:px-8 py-14">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div>
              <span className="font-heading text-2xl font-semibold text-white">{ORG.name}</span>
              <p className="mt-1 italic text-pink-soft">{ORG.tagline}</p>
              <p className="mt-4 text-sm text-white/70">
                Building safe pathways for mothers to heal, rebuild, and reconnect with their children in the {ORG.city} area.
              </p>
              <div className="mt-5 space-y-1 text-sm text-white/80">
                <p>
                  <a href={`mailto:${ORG.email}`} className="hover:text-pink-soft hover:underline">{ORG.email}</a>
                </p>
                <p>
                  <a href={`tel:${ORG.phoneHref}`} className="hover:text-pink-soft hover:underline">{ORG.phone}</a>
                </p>
              </div>
            </div>

            {/* Explore */}
            <nav aria-label="Footer">
              <h3 className="text-sm font-bold uppercase tracking-widest text-pink-soft">Explore</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-white/80 hover:text-white hover:underline">{item.label}</Link>
                  </li>
                ))}
                <li><Link href="/donate" className="text-white/80 hover:text-white hover:underline">Donate</Link></li>
                <li><Link href="/volunteer" className="text-white/80 hover:text-white hover:underline">Volunteer</Link></li>
              </ul>
            </nav>

            {/* SEO landers — programs */}
            <nav aria-label={SEO_LANDERS.programsHeading}>
              <h3 className="text-sm font-bold uppercase tracking-widest text-pink-soft">{SEO_LANDERS.programsHeading}</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {SEO_LANDERS.programs.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-white/80 hover:text-white hover:underline">{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* SEO landers — regions */}
            <nav aria-label={SEO_LANDERS.regionsHeading}>
              <h3 className="text-sm font-bold uppercase tracking-widest text-pink-soft">{SEO_LANDERS.regionsHeading}</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {SEO_LANDERS.regions.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-white/80 hover:text-white hover:underline">{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm text-white/60">
            <span>{ORG.copyright}</span>
            <div className="flex items-center gap-4">
              <a href={ORG.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white" aria-label="LinkedIn">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
