import Link from 'next/link';
import { notFound } from 'next/navigation';
import Shell from '@/components/Shell';
import { NEWS } from '@/lib/content';

export function generateStaticParams() {
  return NEWS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = NEWS.find((p) => p.slug === slug);
  if (!post) return { title: 'News' };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, images: post.image ? [post.image] : [] },
  };
}

function formatDate(d) {
  return new Date(d).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

export default async function NewsArticle({ params }) {
  const { slug } = await params;
  const post = NEWS.find((p) => p.slug === slug);
  if (!post) notFound();

  const others = NEWS.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <Shell>
      <article>
        {/* Article hero */}
        <header className="relative overflow-hidden bg-plum text-white">
          {post.image && (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={post.image} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-30" />
              <div className="absolute inset-0 bg-gradient-to-t from-plum-deep via-plum-deep/80 to-plum/40" />
            </>
          )}
          <div className="container-mh relative px-5 md:px-8 py-20 md:py-28">
            <Link href="/news" className="inline-flex items-center gap-1 text-sm font-semibold text-pink-soft hover:text-white">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
              All News
            </Link>
            <div className="mt-6 max-w-3xl">
              <time className="text-sm font-semibold uppercase tracking-wider text-pink-soft">{formatDate(post.date)}</time>
              <h1 className="mt-2 font-heading text-3xl md:text-5xl font-semibold leading-tight">{post.title}</h1>
              {post.author && <p className="mt-4 text-white/80">By {post.author}</p>}
            </div>
          </div>
        </header>

        {/* Body */}
        <div className="section">
          <div className="container-mh max-w-3xl">
            <div className="prose-mh" dangerouslySetInnerHTML={{ __html: post.body }} />

            <div className="mt-12 rounded-3xl bg-pink-blush p-8 text-center">
              <h2 className="font-heading text-2xl font-semibold text-plum-dark">Help us make a difference</h2>
              <p className="mt-2 text-muted">Support Mommy Haven’s mission of helping mothers heal, rebuild, and reconnect.</p>
              <div className="mt-6 flex flex-wrap justify-center gap-4">
                <Link href="/donate" className="btn-primary">Donate</Link>
                <Link href="/get-involved" className="btn-outline">Get Involved</Link>
              </div>
            </div>
          </div>
        </div>

        {/* More posts */}
        {others.length > 0 && (
          <section className="section pt-0">
            <div className="container-mh">
              <h2 className="font-heading text-2xl font-semibold text-plum-dark">More from Mommy Haven</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {others.map((p) => (
                  <Link key={p.slug} href={`/news/${p.slug}`} className="group flex gap-4 rounded-2xl bg-white p-4 shadow-card hover:shadow-soft transition-all">
                    <div className="h-20 w-24 flex-none overflow-hidden rounded-xl bg-pink-blush">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.image} alt="" className="h-full w-full object-cover" />
                    </div>
                    <div>
                      <time className="text-xs font-semibold uppercase tracking-wider text-pink-dark">{formatDate(p.date)}</time>
                      <h3 className="mt-1 font-heading text-lg font-semibold text-plum group-hover:text-pink-dark">{p.title}</h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </article>
    </Shell>
  );
}
