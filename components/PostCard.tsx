import Link from "next/link";
import { formatDate, slugifyCategory, type PostMeta } from "@/lib/posts";

export default function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-md">
      <Link
        href={`/category/${slugifyCategory(post.category)}`}
        className="text-xs font-semibold uppercase tracking-wide text-brand-600"
      >
        {post.category}
      </Link>
      <h3 className="mt-2 text-lg font-bold leading-snug text-ink group-hover:text-brand-600">
        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
      </h3>
      <p className="mt-2 line-clamp-3 flex-1 text-sm text-slate-600">{post.description}</p>
      <p className="mt-4 text-xs text-slate-500">
        {formatDate(post.date)} · {post.readingTime}
      </p>
    </article>
  );
}
