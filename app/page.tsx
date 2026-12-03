import Link from "next/link";
import { siteConfig } from "@/site.config";
import { getAllPosts, getAllCategories } from "@/lib/posts";
import { affiliateTools } from "@/affiliates";
import PostCard from "@/components/PostCard";
import Newsletter from "@/components/Newsletter";

export default function HomePage() {
  const posts = getAllPosts();
  const featured = posts.filter((p) => p.featured).slice(0, 3);
  const latest = posts.slice(0, 6);
  const categories = getAllCategories();

  return (
    <>
      {/* Hero */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-brand-50 via-white to-white">
        <div className="container-page grid items-center gap-10 py-20 md:grid-cols-2">
          <div>
            <p className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">
              Hands-on SaaS & AI tool reviews
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl">
              Find the right software to grow your business — faster.
            </h1>
            <p className="mt-5 text-lg text-slate-600">{siteConfig.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/blog" className="btn-primary">Read the latest guides</Link>
              <Link href="/resources" className="btn-secondary">See my tool stack</Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              ["🧪", "Tested hands-on", "Real accounts, real workflows — not spec sheet rewrites."],
              ["⚖️", "Honest comparisons", "Clear pros, cons, and who each tool is really for."],
              ["💸", "Save money", "Pricing breakdowns and the best deals we can find."],
              ["🚀", "Grow faster", "Practical playbooks for founders and small teams."],
            ].map(([icon, title, text]) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="text-2xl">{icon}</div>
                <p className="mt-2 font-bold text-ink">{title}</p>
                <p className="mt-1 text-sm text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      {featured.length > 0 && (
        <section className="container-page py-16">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-extrabold text-ink">Featured guides</h2>
            <Link href="/blog" className="text-sm font-semibold text-brand-600 hover:underline">View all →</Link>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {featured.map((p) => <PostCard key={p.slug} post={p} />)}
          </div>
        </section>
      )}

      {/* Categories */}
      <section className="container-page py-4">
        <div className="flex flex-wrap gap-3">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:border-brand-500 hover:text-brand-600"
            >
              {c.name} <span className="text-slate-400">({c.count})</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest */}
      <section className="container-page py-16">
        <h2 className="text-2xl font-extrabold text-ink">Latest articles</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latest.map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
      </section>

      {/* Tools strip */}
      <section className="container-page py-8">
        <div className="rounded-2xl border border-slate-200 p-8">
          <h2 className="text-xl font-extrabold text-ink">Tools we cover</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {affiliateTools.map((t) => (
              <span key={t.id} className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700">
                {t.name}
              </span>
            ))}
          </div>
          <Link href="/resources" className="mt-6 inline-block text-sm font-semibold text-brand-600 hover:underline">
            See my recommended stack →
          </Link>
        </div>
      </section>

      {/* About teaser + newsletter */}
      <section className="container-page grid gap-8 py-16 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 p-8">
          <h2 className="text-xl font-extrabold text-ink">Hi, I&apos;m {siteConfig.author.name} 👋</h2>
          <p className="mt-3 text-slate-600">{siteConfig.author.bio}</p>
          <Link href="/about" className="mt-5 inline-block text-sm font-semibold text-brand-600 hover:underline">
            More about me →
          </Link>
        </div>
        <Newsletter />
      </section>
    </>
  );
}
