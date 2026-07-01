import './globals.css';
import { Fraunces, Nunito_Sans } from 'next/font/google';
import { CREATOR } from '@/lib/creator';

const heading = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-heading',
  display: 'swap',
});

const body = Nunito_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '600', '700', '800'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: CREATOR.title,
    template: `%s | ${CREATOR.name}`,
  },
  description: CREATOR.description,
  applicationName: CREATOR.siteName,
  referrer: 'origin-when-cross-origin',
  keywords: [
    'Mommy Haven', 'transitional housing for mothers', 'Philadelphia',
    'mothers in recovery', 'reunite with children', 'Sister Circle',
    'halfway home for mothers', 'family reunification',
  ],
  creator: CREATOR.name,
  publisher: CREATOR.siteName,
  formatDetection: { email: false, address: false, telephone: false },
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
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  openGraph: {
    type: 'website',
    siteName: CREATOR.siteName,
    title: CREATOR.title,
    description: CREATOR.description,
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body className="font-sans antialiased bg-cream text-ink">{children}</body>
    </html>
  );
}
