import type { MetadataRoute } from "next";
import { siteConfig } from "@/site.config";
import { getAllPosts, getAllCategories } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/blog", "/resources", "/about", "/contact", "/affiliate-disclosure", "/privacy-policy", "/terms"].map(
    (p) => ({ url: `${siteConfig.url}${p}`, lastModified: new Date() })
  );
  const posts = getAllPosts().map((p) => ({ url: `${siteConfig.url}/blog/${p.slug}`, lastModified: new Date(p.date) }));
  const cats = getAllCategories().map((c) => ({ url: `${siteConfig.url}/category/${c.slug}`, lastModified: new Date() }));
  return [...staticPages, ...posts, ...cats];
}
