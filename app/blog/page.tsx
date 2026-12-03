import type { Metadata } from "next";
import { getAllPosts, getAllCategories } from "@/lib/posts";
import PostCard from "@/components/PostCard";
import PageHeader from "@/components/PageHeader";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog",
  description: "Reviews, comparisons, and practical guides for SaaS, AI, and productivity tools.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = getAllPosts();
  const categories = getAllCategories();
  return (
    <>
      <PageHeader title="Blog" subtitle="Reviews, comparisons, and practical guides for SaaS, AI, and productivity tools." />
      <div className="container-page py-12">
        <div className="mb-8 flex flex-wrap gap-3">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:border-brand-500 hover:text-brand-600"
            >
              {c.name}
            </Link>
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
      </div>
    </>
  );
}
