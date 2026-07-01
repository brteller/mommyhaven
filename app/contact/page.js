import Shell from '@/components/Shell';
import PageHero from '@/components/PageHero';
import ContactForm from '@/components/ContactForm';
import { CONTACT, ORG } from '@/lib/content';

export const metadata = {
  title: 'Contact',
  description: CONTACT.hero.subtitle,
};

export default function ContactPage() {
  return (
    <Shell>
      <PageHero eyebrow={CONTACT.hero.eyebrow} title={CONTACT.hero.title} subtitle={CONTACT.hero.subtitle} />

      <section className="section">
        <div className="container-mh grid gap-12 lg:grid-cols-[1fr,1.2fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <h2 className="font-heading text-2xl font-semibold text-plum">Contact Mommy Haven</h2>
            <p className="mt-3 text-ink/75">{CONTACT.note}</p>

            <div className="mt-8 space-y-4">
              <ContactRow label="Email" value={ORG.email} href={`mailto:${ORG.email}`} icon="mail" />
              <ContactRow label="Phone" value={ORG.phone} href={`tel:${ORG.phoneHref}`} icon="phone" />
              <ContactRow label="Area" value={ORG.city} icon="pin" />
            </div>

            <p className="mt-8 font-heading text-xl italic text-pink-dark">
              Together, we can help mothers and children reunite, restore, and rise.
            </p>
          </div>

          <div className="rounded-3xl border border-plum/10 bg-white p-6 md:p-10 shadow-card">
            <h3 className="font-heading text-2xl font-semibold text-plum">Send us a message</h3>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}

function ContactRow({ label, value, href, icon }) {
  const icons = {
    mail: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l9 6 9-6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />,
    phone: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.95.68l1.5 4.5a1 1 0 01-.5 1.2l-2.26 1.13a11 11 0 005.52 5.52l1.13-2.26a1 1 0 011.2-.5l4.5 1.5a1 1 0 01.68.95V19a2 2 0 01-2 2h-1C9.72 21 3 14.28 3 6V5z" />,
    pin: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z" />,
  };
  const content = (
    <div className="flex items-center gap-4">
      <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-pink-blush text-plum">
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">{icons[icon]}</svg>
      </span>
      <span>
        <span className="block text-xs font-semibold uppercase tracking-wider text-muted">{label}</span>
        <span className="font-semibold text-plum-dark">{value}</span>
      </span>
    </div>
  );
  return href ? <a href={href} className="block hover:opacity-80">{content}</a> : content;
}
