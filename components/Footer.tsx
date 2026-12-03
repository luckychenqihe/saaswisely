import Link from "next/link";
import { siteConfig } from "@/site.config";

export default function Footer() {
  const socials = Object.entries(siteConfig.social).filter(([, v]) => v);
  return (
    <footer className="mt-20 border-t border-slate-200 bg-slate-50">
      <div className="container-page grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="text-lg font-extrabold text-ink">{siteConfig.name}</p>
          <p className="mt-2 max-w-md text-sm text-slate-600">{siteConfig.description}</p>
          {socials.length > 0 && (
            <div className="mt-4 flex gap-4 text-sm">
              {socials.map(([k, v]) => (
                <a key={k} href={v} target="_blank" rel="noopener noreferrer" className="capitalize text-slate-600 hover:text-brand-600">
                  {k}
                </a>
              ))}
            </div>
          )}
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">Explore</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li><Link href="/blog" className="hover:text-brand-600">All Articles</Link></li>
            <li><Link href="/category/reviews" className="hover:text-brand-600">Reviews</Link></li>
            <li><Link href="/category/comparisons" className="hover:text-brand-600">Comparisons</Link></li>
            <li><Link href="/resources" className="hover:text-brand-600">Recommended Tools</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">Company</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li><Link href="/about" className="hover:text-brand-600">About</Link></li>
            <li><Link href="/contact" className="hover:text-brand-600">Contact</Link></li>
            <li><Link href="/affiliate-disclosure" className="hover:text-brand-600">Affiliate Disclosure</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-brand-600">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-brand-600">Terms of Use</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200">
        <div className="container-page py-6 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved. Some links on this site are affiliate
            links — if you buy through them, we may earn a commission at no extra cost to you.{" "}
            <Link href="/affiliate-disclosure" className="underline">Learn more</Link>.
          </p>
        </div>
      </div>
    </footer>
  );
}
