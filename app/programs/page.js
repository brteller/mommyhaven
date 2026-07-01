import Link from 'next/link';
import Shell from '@/components/Shell';
import PageHero from '@/components/PageHero';
import { PROGRAMS } from '@/lib/content';

export const metadata = {
  title: 'Programs',
  description: PROGRAMS.hero.subtitle,
};

export default function ProgramsPage() {
  return (
    <Shell>
      <PageHero {...PROGRAMS.hero} />

      <section className="section">
        <div className="container-mh">
          <div className="grid gap-6 md:grid-cols-2">
            {PROGRAMS.list.map((p) => (
              <div key={p.name} className="rounded-3xl border border-plum/10 bg-white p-8 shadow-card transition-all hover:-translate-y-1 hover:shadow-soft">
                <div className="flex items-center gap-3">
                  <h2 className="font-heading text-2xl font-semibold text-plum">{p.name}</h2>
                  {p.status && (
                    <span className="rounded-full bg-gold/20 px-3 py-1 text-xs font-bold uppercase tracking-wide text-gold-dark">{p.status}</span>
                  )}
                </div>
                <p className="mt-3 leading-relaxed text-ink/75">{p.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-3xl bg-gradient-to-br from-plum to-plum-dark px-8 py-14 text-center text-white">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-pink-soft">{PROGRAMS.closing.heading}</span>
            <h2 className="mt-3 font-heading text-3xl md:text-4xl font-semibold">{PROGRAMS.closing.body}</h2>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/get-involved" className="btn-pink">Get Involved</Link>
              <Link href="/donate" className="inline-flex items-center justify-center rounded-full border-2 border-white/70 px-7 py-3.5 font-semibold text-white transition-all hover:bg-white hover:text-plum">Donate</Link>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
