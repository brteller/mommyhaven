// Organization identity + SEO metadata helpers.
// The get*MetadataFromParams functions power the ColdStart SEO landing pages
// (dynamic [slug1]/[slug2]/... routes). Editable brand copy lives in lib/content.js.

export const CREATOR = {
  name: 'Mommy Haven',
  shortName: 'Mommy Haven',
  title: 'Mommy Haven | Transitional Housing & Support for Mothers in Philadelphia',
  description:
    'Mommy Haven helps mothers rebuild their lives and reconnect with their children after hardship — safe transitional housing, Sister Circle support, and holistic resources in the Philadelphia area.',
  siteName: 'Mommy Haven',
  // Donation / primary action URL — set NEXT_PUBLIC_DONATE_URL or leave as the on-site page.
  donateUrl: process.env.NEXT_PUBLIC_DONATE_URL || '/donate',
};

function humanizeSlug(value = '') {
  return String(value)
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (l) => l.toUpperCase());
}

export function getSEOMetadataFromParams(params, data, origin) {
  const isHome = !params?.category && !params?.country;
  if (isHome) {
    return {
      title: CREATOR.title,
      description: CREATOR.description,
      canonical: origin || '',
      categoryName: CREATOR.name,
      locationStr: '',
      keywords: [
        'transitional housing for mothers', 'halfway homes philadelphia',
        'recovery housing for women', 'family reunification', 'Mommy Haven',
      ],
    };
  }
  const category = data?.category?.name || humanizeSlug(params?.category) || CREATOR.name;
  const parts = [];
  if (params?.country) parts.push(humanizeSlug(params.country));
  if (params?.state) parts.push(humanizeSlug(params.state));
  if (params?.city) parts.push(humanizeSlug(params.city));
  const locationStr = parts.join(', ');
  const title = locationStr
    ? `${category} in ${locationStr} | ${CREATOR.siteName}`
    : `${category} | ${CREATOR.siteName}`;
  const description = locationStr
    ? `${category} in ${locationStr}. ${CREATOR.description}`
    : `${category}. ${CREATOR.description}`;
  const pathname = [params?.country, params?.state, params?.city, params?.category].filter(Boolean).join('/');
  return {
    title,
    description,
    canonical: origin ? `${origin}/${pathname}` : `/${pathname}`,
    categoryName: category,
    locationStr,
    keywords: [
      category,
      locationStr ? `${category} in ${locationStr}` : category,
      'transitional housing', 'housing for mothers', 'Philadelphia', 'Mommy Haven',
    ],
  };
}

export function getRouteMetadataFromParams(params, data, origin) {
  const seo = getSEOMetadataFromParams(params, data, origin);
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    category: seo.categoryName,
    alternates: seo.canonical ? { canonical: seo.canonical } : undefined,
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: seo.canonical,
      type: 'website',
      siteName: CREATOR.siteName,
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
  };
}
