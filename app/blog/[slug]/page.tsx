import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { getAllPosts, getPostBySlug, formatDate, slugifyCategory } from "@/lib/posts";
import { siteConfig } from "@/site.config";
import Disclosure from "@/components/Disclosure";
import AffiliateButton from "@/components/AffiliateButton";
import ProductBox from "@/components/ProductBox";
import ComparisonTable from "@/components/ComparisonTable";
import Callout from "@/components/Callout";
import PostCard from "@/components/PostCard";

const components = { AffiliateButton, ProductBox, ComparisonTable, Callout };

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      authors: [siteConfig.author.name],
    },
  };
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getAllPosts()
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Person", name: siteConfig.author.name },
    publisher: { "@type": "Organization", name: siteConfig.name },
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
  };

  return (
    <article className="container-page py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-3xl">
        <nav className="text-sm text-slate-500">
          <Link href="/" className="hover:text-brand-600">Home</Link> /{" "}
          <Link href="/blog" className="hover:text-brand-600">Blog</Link> /{" "}
          <Link href={`/category/${slugifyCategory(post.category)}`} className="hover:text-brand-600">
            {post.category}
          </Link>
        </nav>
        <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">{post.title}</h1>
        <p className="mt-4 text-lg text-slate-600">{post.description}</p>
        <div className="mt-6 flex items-center gap-3 border-b border-slate-200 pb-6 text-sm text-slate-500">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={siteConfig.author.avatar} alt={siteConfig.author.name} className="h-10 w-10 rounded-full bg-slate-100" />
          <div>
            <p className="font-semibold text-slate-800">{siteConfig.author.name}</p>
            <p>
              Updated {formatDate(post.date)} · {post.readingTime}
            </p>
          </div>
        </div>

        <Disclosure />

        <div className="prose prose-slate max-w-none prose-headings:font-extrabold prose-headings:text-ink prose-a:text-brand-600">
          <MDXRemote
            source={post.content}
            components={components}
            options={{ blockJS: false, mdxOptions: { remarkPlugins: [remarkGfm] } }}
          />
        </div>

        {post.tags.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <span key={t} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">#{t}</span>
            ))}
          </div>
        )}

        <div className="mt-10 flex gap-4 rounded-2xl border border-slate-200 p-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={siteConfig.author.avatar} alt={siteConfig.author.name} className="h-14 w-14 rounded-full bg-slate-100" />
          <div>
            <p className="font-bold text-ink">About {siteConfig.author.name}</p>
            <p className="mt-1 text-sm text-slate-600">{siteConfig.author.bio}</p>
            <Link href="/about" className="mt-2 inline-block text-sm font-semibold text-brand-600 hover:underline">Read more →</Link>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mx-auto mt-16 max-w-6xl">
          <h2 className="text-xl font-extrabold text-ink">Related articles</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((p) => <PostCard key={p.slug} post={p} />)}
          </div>
        </section>
      )}
    </article>
  );
}
