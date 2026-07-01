import Link from 'next/link';
import Shell from '@/components/Shell';
import PageHero from '@/components/PageHero';
import { NEWS } from '@/lib/content';

export const metadata = {
  title: 'News',
  description: 'The latest news, events, and stories from Mommy Haven.',
};

function formatDate(d) {
  return new Date(d).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

export default function NewsPage() {
  const posts = [...NEWS].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <Shell>
      <PageHero
        eyebrow="News & Updates"
        title="The latest from Mommy Haven"
        subtitle="Events, stories, and ways to help mothers and children in our community."
      />

      <section className="section">
        <div className="container-mh">
          {posts.length === 0 ? (
            <p className="text-center text-muted">No posts yet — check back soon.</p>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/news/${post.slug}`}
                  className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-card transition-all hover:-translate-y-1 hover:shadow-soft"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-pink-blush">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={post.image} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <time className="text-xs font-semibold uppercase tracking-wider text-pink-dark">{formatDate(post.date)}</time>
                    <h2 className="mt-2 font-heading text-xl font-semibold text-plum">{post.title}</h2>
                    <p className="mt-2 flex-1 text-sm text-muted">{post.excerpt}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-pink-dark">
                      Read more
                      <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </Shell>
  );
}
