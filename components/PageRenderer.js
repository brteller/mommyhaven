import Link from 'next/link';
import Shell from '@/components/Shell';
import { CREATOR } from '@/lib/creator';

// ============================================================================
//  ColdStart SEO Landing Page renderer  (Mommy Haven themed)
//  ---------------------------------------------------------------------------
//  This component renders the programmatic, search-optimized landing pages
//  served from the ColdStart API (see lib/api.js). It powers the dynamic
//  routes app/[slug1]/[slug2]/[slug3]/[slug4]. The ColdStart *structure* is
//  preserved: it consumes `htmlContent` from the API, builds cross-linked
//  "pill" navigation from returned category/location pages, and keeps the SEO
//  metadata pipeline in lib/creator.js.
//
//  Configure Mommy Haven's own ColdStart categories (program types) and
//  locations (Philadelphia-area regions) in your ColdStart account, then set
//  API_KEY_SECRET + DEFAULT_CATEGORY in .env. See README.
// ============================================================================

function humanize(value = '') {
  return String(value).replace(/[-/]/g, ' ').replace(/\s+/g, ' ').trim().replace(/\b\w/g, (l) => l.toUpperCase());
}

function getPageContext(htmlContent, pathname) {
  const parts = (pathname || '').split('/').filter(Boolean);
  if (!htmlContent || (htmlContent && htmlContent.message)) {
    return { type: parts.length ? 'fallback' : 'home', parts };
  }
  if (parts.length === 4 && htmlContent.city?.city) return { type: 'city-category', parts, location: htmlContent.city };
  if (parts.length === 3 && htmlContent.state?.state) return { type: 'state-category', parts, location: htmlContent.state };
  if (parts.length === 2) return { type: 'country-category', parts };
  if (parts.length === 1 && htmlContent.category?.name) return { type: 'category', parts };
  return { type: parts.length ? 'fallback' : 'home', parts };
}

function locationString(htmlContent, ctx) {
  if (ctx.type === 'city-category') {
    const city = htmlContent.city?.city;
    const state = htmlContent.city?.state?.state || htmlContent.state?.state || humanize(ctx.parts[1]);
    return [city, state].filter(Boolean).join(', ');
  }
  if (ctx.type === 'state-category') {
    return htmlContent.state?.state || humanize(ctx.parts[1]);
  }
  if (ctx.type === 'country-category') return humanize(ctx.parts[0]);
  return '';
}

// Build cross-link "pills" from ColdStart data (categories / states / cities).
function getNavigationItems(htmlContent) {
  if (!htmlContent) return [];
  const toArray = (x) => (Array.isArray(x) ? x : x ? [x] : []);

  if (Array.isArray(htmlContent.categories) && htmlContent.categories.length > 0) {
    return htmlContent.categories
      .map((item) => ({
        name: item.name ?? item.category?.name ?? '',
        slug: item.slug ?? item.url ?? (item.name ? `/${String(item.name).toLowerCase().replace(/\s+/g, '-')}` : '#'),
      }))
      .filter((i) => i.name);
  }

  const pagesState = toArray(htmlContent.pages_state);
  const pagesCity = toArray(htmlContent.pages_city);
  const pagesCountry = toArray(htmlContent.pages_country);
  const label = (cat, loc) => (cat && loc ? `${cat} in ${loc}` : loc || cat || '');
  const catName = htmlContent.category?.name;

  const dedupe = (pages, key, name) => {
    const seen = new Set();
    return pages
      .filter((p) => {
        const v = key(p);
        if (!v || seen.has(v)) return false;
        seen.add(v);
        return true;
      })
      .map((p) => ({ name: name(p), slug: p.url }));
  };

  if (pagesState.length) return dedupe(pagesState, (p) => p.state?.state, (p) => label(p.category?.name ?? catName, p.state.state));
  if (pagesCity.length) return dedupe(pagesCity, (p) => p.city?.city, (p) => label(p.category?.name ?? catName, p.city.city));
  if (pagesCountry.length) return dedupe(pagesCountry, (p) => p.country?.country, (p) => label(p.category?.name ?? catName, p.country.country));

  const dataArray = Array.isArray(htmlContent) ? htmlContent : [];
  const seen = new Set();
  return dataArray
    .filter((item) => item.category?.name && !seen.has(item.category.name) && seen.add(item.category.name))
    .map((item) => ({ name: item.category.name, slug: item.url }));
}

const SUPPORTS = [
  { title: 'Safe transitional housing', body: 'A stable, supportive place for mothers to land while they rebuild their independence.' },
  { title: 'Sister Circle support', body: 'Peer support groups where women heal and grow together through guided connection.' },
  { title: 'Resource navigation', body: 'Connections to counseling, employment, and community resources across the region.' },
  { title: 'Family reunification', body: 'Guidance and Mommy & Me activities that help mothers reconnect with their children.' },
];

export default function PageRenderer({ htmlContent, pathname = '', origin = '' }) {
  const ctx = getPageContext(htmlContent, pathname);
  const c = htmlContent?.content || {};
  const category = htmlContent?.category?.name || (ctx.parts?.length ? humanize(ctx.parts[ctx.parts.length - 1]) : CREATOR.name);
  const loc = locationString(htmlContent, ctx);

  const heroHeadline = c.hero_headline || (loc ? `${category} in ${loc}` : category);
  const heroSub = c.hero_subheadline || c.hero_description ||
    (loc
      ? `Mommy Haven supports mothers in ${loc} with ${String(category).toLowerCase()} — safe housing, Sister Circle support, and a path back to their children.`
      : CREATOR.description);
  const heroImage = c.hero_image_url || 'https://mommyhaven.org/images/Element18461.jpg';

  const benefitsRaw = c.features || c.benefits;
  const benefits = Array.isArray(benefitsRaw) && benefitsRaw.length
    ? benefitsRaw
    : [
        'Safe, stable, supportive environment',
        'Built by women with lived experience',
        'Holistic support for mothers and children',
        'Serving Philadelphia and surrounding communities',
      ];

  const bodyCopy = c.seo_body || c.body || null;
  const pills = getNavigationItems(htmlContent);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': loc ? 'Service' : 'Organization',
    name: loc ? `${category} in ${loc}` : CREATOR.siteName,
    description: heroSub,
    url: origin ? `${origin}${pathname}` : pathname,
    provider: { '@type': 'Organization', name: CREATOR.name },
    ...(loc ? { areaServed: { '@type': 'Place', name: loc } } : {}),
  };

  return (
    <Shell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-plum text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={heroImage} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-r from-plum-deep via-plum-deep/85 to-plum/30" />
        <div className="container-mh relative px-5 md:px-8 py-24 md:py-32">
          <div className="max-w-2xl">
            <span className="inline-block text-sm font-semibold uppercase tracking-[0.18em] text-pink-soft">
              {loc ? `Mommy Haven · ${loc}` : 'Mommy Haven'}
            </span>
            <h1 className="mt-4 font-heading text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.08]">
              {heroHeadline}
            </h1>
            <p className="mt-5 text-lg md:text-xl text-white/85 leading-relaxed">{heroSub}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="btn-pink">Reach Out for Support</Link>
              <Link href="/programs" className="inline-flex items-center justify-center rounded-full border-2 border-white/70 px-7 py-3.5 font-semibold text-white transition-all hover:bg-white hover:text-plum">
                Our Programs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Intro / body */}
      <section className="section">
        <div className="container-mh grid gap-10 lg:grid-cols-[1.3fr,1fr] lg:items-start">
          <div>
            <span className="eyebrow">{loc ? `Serving ${loc}` : 'How we help'}</span>
            <h2 className="mt-3 font-heading text-3xl md:text-4xl font-semibold text-plum-dark leading-tight">
              {loc ? `Support for mothers in ${loc}` : `${category}`}
            </h2>
            {bodyCopy ? (
              <div className="prose-mh mt-5" dangerouslySetInnerHTML={{ __html: bodyCopy }} />
            ) : (
              <>
                <p className="mt-5 text-lg leading-relaxed text-ink/75">
                  Mommy Haven is a supportive community built by women with lived experience, created to help mothers
                  rebuild their lives and reconnect with their children after hardship such as addiction, incarceration,
                  domestic violence, and other life-altering circumstances.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-ink/75">
                  {loc
                    ? `If you or someone you love is looking for ${String(category).toLowerCase()} in ${loc}, we’re here to help you find a safe path forward.`
                    : 'We provide safe, stable transitional housing and holistic support so mothers can heal, grow, and restore their role within their families.'}
                </p>
              </>
            )}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/get-involved" className="btn-primary">Get Involved</Link>
              <Link href="/about" className="btn-outline">About Mommy Haven</Link>
            </div>
          </div>

          <aside className="rounded-3xl bg-pink-blush p-8">
            <h3 className="font-heading text-xl font-semibold text-plum-dark">What we provide</h3>
            <ul className="mt-4 space-y-3">
              {benefits.map((b, i) => (
                <li key={i} className="flex items-start gap-3 text-ink/80">
                  <span className="mt-1 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-pink text-white">
                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Supports */}
      <section className="section bg-pink-blush">
        <div className="container-mh">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Our Support</span>
            <h2 className="mt-3 font-heading text-3xl md:text-4xl font-semibold text-plum-dark">Wraparound support for mothers</h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SUPPORTS.map((s) => (
              <div key={s.title} className="rounded-3xl bg-white p-6 shadow-card">
                <h3 className="font-heading text-lg font-semibold text-plum">{s.title}</h3>
                <p className="mt-2 text-sm text-muted">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-link pills (ColdStart SEO) */}
      {pills.length > 0 && (
        <section className="section">
          <div className="container-mh text-center">
            <span className="eyebrow">Explore More</span>
            <h2 className="mt-3 font-heading text-2xl md:text-3xl font-semibold text-plum-dark">Related programs &amp; areas we serve</h2>
            <div className="mt-8 flex flex-wrap justify-center gap-2.5">
              {pills.map((item, i) => (
                <Link
                  key={i}
                  href={item.slug || '#'}
                  className="inline-block rounded-full border border-plum/15 bg-white px-4 py-2 text-sm text-ink/80 transition-colors hover:border-plum hover:text-plum"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section pt-0">
        <div className="container-mh rounded-3xl bg-gradient-to-br from-plum to-plum-dark px-8 py-14 md:px-16 text-center text-white">
          <h2 className="font-heading text-3xl md:text-4xl font-semibold">You don’t have to do this alone.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/85 text-lg">
            Reach out to Mommy Haven to learn about our programs, or help us support more mothers on their journey home.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-pink">Contact Us</Link>
            <Link href="/donate" className="inline-flex items-center justify-center rounded-full border-2 border-white/70 px-7 py-3.5 font-semibold text-white transition-all hover:bg-white hover:text-plum">Donate</Link>
          </div>
        </div>
      </section>
    </Shell>
  );
}
