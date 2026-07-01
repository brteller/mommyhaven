import Shell from '@/components/Shell';
import PageHero from '@/components/PageHero';
import VolunteerForm from '@/components/VolunteerForm';
import { VOLUNTEER } from '@/lib/content';

export const metadata = {
  title: 'Volunteer',
  description: VOLUNTEER.hero.subtitle,
};

export default function VolunteerPage() {
  return (
    <Shell>
      <PageHero eyebrow={VOLUNTEER.hero.eyebrow} title={VOLUNTEER.hero.title} subtitle={VOLUNTEER.hero.subtitle} image={VOLUNTEER.hero.image} />

      <section className="section">
        <div className="container-mh grid gap-12 lg:grid-cols-[1fr,1.1fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <span className="eyebrow">Lend a hand</span>
            <h2 className="mt-3 font-heading text-3xl md:text-4xl font-semibold text-plum-dark">
              Make a meaningful impact
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/75">
              Thank you for your interest in volunteering with Mommy Haven. Your time, skills, and compassion can help
              support mothers as they heal, grow, and reconnect with their children.
            </p>
            <p className="mt-4 text-ink/75">{VOLUNTEER.body}</p>
            <div className="mt-8 overflow-hidden rounded-3xl bg-pink-blush shadow-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={VOLUNTEER.hero.image} alt="Volunteers with Mommy Haven" className="h-full w-full object-cover" />
            </div>
          </div>

          <div className="rounded-3xl border border-plum/10 bg-white p-6 md:p-10 shadow-card">
            <h3 className="font-heading text-2xl font-semibold text-plum">Volunteer sign-up</h3>
            <p className="mt-1 text-muted">Tell us a little about you and we’ll be in touch.</p>
            <div className="mt-6">
              <VolunteerForm />
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
