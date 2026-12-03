import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPosts, getAllCategories, slugifyCategory } from "@/lib/posts";
import PostCard from "@/components/PostCard";
import PageHeader from "@/components/PageHeader";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllCategories().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const cat = getAllCategories().find((c) => c.slug === slug);
  return cat ? { title: cat.name, alternates: { canonical: `/category/${slug}` } } : {};
}

export default async function CategoryPage({ params }: Params) {
  const { slug } = await params;
  const cat = getAllCategories().find((c) => c.slug === slug);
  if (!cat) notFound();
  const posts = getAllPosts().filter((p) => slugifyCategory(p.category) === slug);
  return (
    <>
      <PageHeader title={cat.name} subtitle={`${cat.count} article${cat.count === 1 ? "" : "s"}`} />
      <div className="container-page grid gap-6 py-12 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => <PostCard key={p.slug} post={p} />)}
      </div>
    </>
  );
}
