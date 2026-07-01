import Shell from '@/components/Shell';
import PageHero from '@/components/PageHero';
import DonateForm from '@/components/DonateForm';
import { DONATE } from '@/lib/content';

export const metadata = {
  title: 'Donate',
  description: DONATE.hero.subtitle,
};

export default function DonatePage() {
  return (
    <Shell>
      <PageHero eyebrow={DONATE.hero.eyebrow} title={DONATE.hero.title} subtitle={DONATE.hero.subtitle} image={DONATE.hero.image} />

      <section className="section">
        <div className="container-mh grid gap-12 lg:grid-cols-[1fr,1.1fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <span className="eyebrow">Your gift matters</span>
            <h2 className="mt-3 font-heading text-3xl md:text-4xl font-semibold text-plum-dark">
              Every contribution makes a difference
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/75">{DONATE.body}</p>
            <div className="mt-8 rounded-3xl bg-pink-blush p-6">
              <p className="font-heading text-xl italic text-pink-dark">
                “No amount is too small — every contribution makes a difference.”
              </p>
            </div>
            <ul className="mt-8 space-y-3 text-ink/75">
              {['Funds the Sister Circle support program', 'Provides resources for mothers and children', 'Builds toward future residential housing'].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-1 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-pink text-white">
                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-plum/10 bg-white p-6 md:p-10 shadow-card">
            <h3 className="font-heading text-2xl font-semibold text-plum">Make a donation</h3>
            <p className="mt-1 text-muted">Give hope. Give healing. Give a fresh start.</p>
            <div className="mt-6">
              <DonateForm amounts={DONATE.amounts} frequencies={DONATE.frequencies} />
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
