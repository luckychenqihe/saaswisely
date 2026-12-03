import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.name} for questions, partnerships, or review requests.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const socials = Object.entries(siteConfig.social).filter(([, v]) => v);
  return (
    <>
      <PageHeader title="Contact" subtitle="Questions, partnership ideas, or a tool you'd like me to review? Get in touch." />
      <div className="container-page py-12">
        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 p-8">
            <h2 className="text-xl font-bold text-ink">Email</h2>
            <p className="mt-2 text-slate-600">The fastest way to reach me. I usually reply within 1–2 business days.</p>
            <a href={`mailto:${siteConfig.contactEmail}`} className="btn-primary mt-6">{siteConfig.contactEmail}</a>
          </div>
          <div className="rounded-2xl border border-slate-200 p-8">
            <h2 className="text-xl font-bold text-ink">Partnerships</h2>
            <p className="mt-2 text-slate-600">
              SaaS companies and affiliate managers: I&apos;m open to product reviews, affiliate partnerships, and
              co-marketing. Please include your product name, program details, and any media kit.
            </p>
            <a
              href={`mailto:${siteConfig.contactEmail}?subject=Partnership%20inquiry`}
              className="btn-secondary mt-6"
            >
              Send a partnership inquiry
            </a>
          </div>
          {socials.length > 0 && (
            <div className="rounded-2xl border border-slate-200 p-8 md:col-span-2">
              <h2 className="text-xl font-bold text-ink">Social</h2>
              <div className="mt-4 flex flex-wrap gap-3">
                {socials.map(([k, v]) => (
                  <a key={k} href={v} target="_blank" rel="noopener noreferrer" className="btn-secondary capitalize">{k}</a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
