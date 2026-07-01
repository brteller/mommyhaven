import Link from 'next/link';
import Shell from '@/components/Shell';
import PageHero from '@/components/PageHero';
import { GET_INVOLVED, ORG } from '@/lib/content';

export const metadata = {
  title: 'Get Involved',
  description: GET_INVOLVED.hero.subtitle,
};

export default function GetInvolvedPage() {
  return (
    <Shell>
      <PageHero {...GET_INVOLVED.hero} />

      <section className="section">
        <div className="container-mh">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Volunteer · Donate · Partner · Share</span>
            <h2 className="mt-3 font-heading text-3xl md:text-4xl font-semibold text-plum-dark">
              There’s a place for you in this work
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {GET_INVOLVED.ways.map((w) => (
              <div key={w.title} className="flex flex-col rounded-3xl border border-plum/10 bg-white p-8 shadow-card">
                <h3 className="font-heading text-2xl font-semibold text-plum">{w.title}</h3>
                <p className="mt-3 flex-1 text-ink/75">{w.body}</p>
                <Link href={w.cta.href} className="btn-outline mt-6 self-start !py-2.5">{w.cta.label}</Link>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-3xl bg-pink-blush px-8 py-12 text-center">
            <h2 className="font-heading text-2xl md:text-3xl font-semibold text-plum-dark">
              Together, we can help families reunite, restore, and rise.
            </h2>
            <p className="mt-3 text-muted">
              Questions? Email us at{' '}
              <a href={`mailto:${ORG.email}`} className="font-semibold text-pink-dark hover:underline">{ORG.email}</a>
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Link href="/donate" className="btn-primary">Donate</Link>
              <Link href="/volunteer" className="btn-pink">Volunteer</Link>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
