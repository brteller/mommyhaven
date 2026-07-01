import Link from 'next/link';
import Shell from '@/components/Shell';

export const metadata = {
  title: 'Thank You',
  description: 'Thank you for reaching out to Mommy Haven. We’ll be in touch soon.',
  robots: 'noindex, nofollow',
};

export default function ThankYouPage() {
  return (
    <Shell>
      <section className="section">
        <div className="container-mh max-w-2xl text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-pink-blush">
            <svg className="h-10 w-10 text-pink-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="mt-6 font-heading text-4xl md:text-5xl font-semibold text-plum-dark">Thank You!</h1>
          <p className="mt-4 text-lg text-ink/75">
            We’ve received your message and someone from our team will get back to you as soon as possible.
          </p>
          <p className="mt-2 font-heading text-xl italic text-pink-dark">Reunite. Restore. Rise.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/" className="btn-primary">Back to Home</Link>
            <Link href="/news" className="btn-outline">Read Our News</Link>
          </div>
        </div>
      </section>
    </Shell>
  );
}
