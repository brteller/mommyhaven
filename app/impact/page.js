import Link from 'next/link';
import Shell from '@/components/Shell';
import PageHero from '@/components/PageHero';
import { IMPACT } from '@/lib/content';

export const metadata = {
  title: 'Impact',
  description: IMPACT.hero.subtitle,
};

export default function ImpactPage() {
  return (
    <Shell>
      <PageHero {...IMPACT.hero} />

      <section className="section">
        <div className="container-mh">
          <div className="grid gap-6 md:grid-cols-2">
            {IMPACT.pillars.map((p, i) => (
              <div key={p.title} className="relative rounded-3xl border border-plum/10 bg-white p-8 shadow-card">
                <span className="font-heading text-5xl font-semibold text-pink-soft">{String(i + 1).padStart(2, '0')}</span>
                <h2 className="mt-2 font-heading text-2xl font-semibold text-plum">{p.title}</h2>
                <p className="mt-3 leading-relaxed text-ink/75">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-pink-blush">
        <div className="container-mh grid gap-10 lg:grid-cols-[1fr,1.2fr] lg:items-center">
          <div>
            <span className="eyebrow">{IMPACT.vision.heading}</span>
            <h2 className="mt-3 font-heading text-3xl md:text-4xl font-semibold text-plum-dark leading-tight">
              {IMPACT.vision.body}
            </h2>
          </div>
          <div className="rounded-3xl bg-white p-8 md:p-10 shadow-card">
            <p className="font-heading text-2xl italic text-pink-dark">Reunite. Restore. Rise.</p>
            <p className="mt-4 text-ink/75">
              Helping mothers reunite with their children, restore their independence, and rise into stable,
              thriving futures — one family at a time.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link href="/donate" className="btn-primary">Support Our Work</Link>
              <Link href="/volunteer" className="btn-outline">Volunteer</Link>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
