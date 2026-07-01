import Link from 'next/link';
import Shell from '@/components/Shell';
import { HOME, NEWS } from '@/lib/content';

export const metadata = {
  title: 'Mommy Haven | Transitional Housing & Support for Mothers in Philadelphia',
  description:
    'Mommy Haven helps mothers rebuild their lives and reconnect with their children after hardship — safe transitional housing, Sister Circle support, and holistic resources in the Philadelphia area.',
};

export default function HomePage() {
  const latest = NEWS[0];

  return (
    <Shell>
      {/* HERO */}
      <section className="relative overflow-hidden bg-plum text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={HOME.hero.image} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-r from-plum-deep via-plum-deep/85 to-plum/30" />
        <div className="container-mh relative px-5 md:px-8 py-24 md:py-36">
          <div className="max-w-2xl">
            <span className="inline-block text-sm font-semibold uppercase tracking-[0.18em] text-pink-soft">
              {HOME.hero.eyebrow}
            </span>
            <h1 className="mt-4 font-heading text-4xl md:text-6xl font-semibold leading-[1.05]">
              {HOME.hero.title}
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/85 leading-relaxed">
              {HOME.hero.subtitle}
            </p>
            <p className="mt-6 font-heading text-2xl italic text-pink-soft">Reunite. Restore. Rise.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href={HOME.hero.primaryCta.href} className="btn-pink">{HOME.hero.primaryCta.label}</Link>
              <Link
                href={HOME.hero.secondaryCta.href}
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/70 px-7 py-3.5 font-semibold text-white transition-all hover:bg-white hover:text-plum"
              >
                {HOME.hero.secondaryCta.label}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK LINK CARDS */}
      <section className="section container-mh -mt-10 md:-mt-16 relative z-10">
        <div className="grid gap-6 md:grid-cols-3">
          {HOME.quickLinks.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group overflow-hidden rounded-3xl bg-white shadow-card transition-all hover:-translate-y-1 hover:shadow-soft"
            >
              <div className="aspect-[16/10] overflow-hidden bg-pink-blush">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={card.image} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <h3 className="font-heading text-xl font-semibold text-plum">{card.title}</h3>
                <p className="mt-2 text-muted">{card.body}</p>
                <span className="mt-4 inline-flex items-center gap-1 font-semibold text-pink-dark">
                  Learn more
                  <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* MISSION */}
      <section className="section">
        <div className="container-mh grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="eyebrow">{HOME.mission.eyebrow}</span>
            <h2 className="mt-3 font-heading text-3xl md:text-4xl font-semibold text-plum-dark leading-tight">
              {HOME.mission.heading}
            </h2>
          </div>
          <div>
            {HOME.mission.paragraphs.map((p, i) => (
              <p key={i} className="mb-4 text-lg leading-relaxed text-ink/75">{p}</p>
            ))}
            <Link href={HOME.mission.cta.href} className="btn-outline mt-2">{HOME.mission.cta.label}</Link>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="bg-plum text-white">
        <div className="container-mh grid grid-cols-2 lg:grid-cols-4 gap-8 px-5 md:px-8 py-14">
          {HOME.stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-heading text-2xl md:text-3xl font-semibold text-pink-soft">{s.value}</div>
              <div className="mt-1 text-sm text-white/80">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED NEWS */}
      {latest && (
        <section className="section">
          <div className="container-mh">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="eyebrow">Latest News</span>
                <h2 className="mt-2 font-heading text-3xl md:text-4xl font-semibold text-plum-dark">From Mommy Haven</h2>
              </div>
              <Link href="/news" className="hidden sm:inline-flex btn-outline !py-2.5">All news</Link>
            </div>
            <Link
              href={`/news/${latest.slug}`}
              className="group mt-8 grid overflow-hidden rounded-3xl bg-white shadow-card md:grid-cols-2 hover:shadow-soft transition-all"
            >
              <div className="aspect-[16/10] md:aspect-auto overflow-hidden bg-pink-blush">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={latest.image} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-8 md:p-10 flex flex-col justify-center">
                <time className="text-sm font-semibold uppercase tracking-wider text-pink-dark">
                  {new Date(latest.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </time>
                <h3 className="mt-2 font-heading text-2xl font-semibold text-plum">{latest.title}</h3>
                <p className="mt-3 text-muted">{latest.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-1 font-semibold text-pink-dark">
                  Read the story
                  <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* CTA BAND */}
      <section className="section">
        <div className="container-mh rounded-3xl bg-gradient-to-br from-plum to-plum-dark px-8 py-14 md:px-16 md:py-20 text-center text-white">
          <h2 className="font-heading text-3xl md:text-4xl font-semibold">When a mother rebuilds, a whole family rises.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/85 text-lg">
            Your support provides safe spaces, healing programs, and a path forward for mothers and their children.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/donate" className="btn-pink">Support a Mother</Link>
            <Link href="/get-involved" className="inline-flex items-center justify-center rounded-full border-2 border-white/70 px-7 py-3.5 font-semibold text-white transition-all hover:bg-white hover:text-plum">Get Involved</Link>
          </div>
        </div>
      </section>
    </Shell>
  );
}
