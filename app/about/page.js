import Link from 'next/link';
import Shell from '@/components/Shell';
import PageHero from '@/components/PageHero';
import { ABOUT } from '@/lib/content';

export const metadata = {
  title: 'About',
  description: ABOUT.hero.subtitle,
};

export default function AboutPage() {
  return (
    <Shell>
      <PageHero {...ABOUT.hero} />

      {/* Intro */}
      <section className="section">
        <div className="container-mh grid gap-12 lg:grid-cols-[1.2fr,1fr] lg:items-center">
          <div>
            {ABOUT.intro.map((p, i) => (
              <p key={i} className="mb-5 text-lg leading-relaxed text-ink/75">{p}</p>
            ))}
            <p className="font-heading text-2xl italic text-pink-dark">Reunite. Restore. Rise.</p>
          </div>
          <div className="overflow-hidden rounded-3xl bg-pink-blush shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ABOUT.hero.image} alt="Mothers supported by Mommy Haven" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="section bg-pink-blush">
        <div className="container-mh">
          <span className="eyebrow">{ABOUT.whatWeDo.heading}</span>
          <h2 className="mt-3 font-heading text-3xl md:text-4xl font-semibold text-plum-dark">How we help mothers move forward</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {ABOUT.whatWeDo.items.map((item) => (
              <div key={item} className="flex items-start gap-4 rounded-2xl bg-white p-6 shadow-card">
                <span className="mt-1 flex h-8 w-8 flex-none items-center justify-center rounded-full bg-pink text-white">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </span>
                <p className="text-ink/80">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container-mh">
          <div className="grid gap-6 md:grid-cols-3">
            {ABOUT.values.map((v) => (
              <div key={v.title} className="rounded-3xl border border-plum/10 bg-white p-8 shadow-card">
                <div className="font-heading text-3xl font-semibold text-pink-dark">{v.title}</div>
                <p className="mt-3 text-muted">{v.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/get-involved" className="btn-primary">Join Our Community</Link>
          </div>
        </div>
      </section>
    </Shell>
  );
}
