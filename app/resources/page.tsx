import type { Metadata } from "next";
import { affiliateTools } from "@/affiliates";
import PageHeader from "@/components/PageHeader";
import Disclosure from "@/components/Disclosure";

export const metadata: Metadata = {
  title: "Recommended Tools",
  description: "The SaaS and AI tools I recommend for running and growing an online business.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  const categories = [...new Set(affiliateTools.map((t) => t.category))];
  return (
    <>
      <PageHeader
        title="My Recommended Tool Stack"
        subtitle="The software I recommend for productivity, content, websites, and growth — organized by category."
      />
      <div className="container-page py-10">
        <Disclosure />
        {categories.map((cat) => (
          <section key={cat} className="mt-10">
            <h2 className="text-xl font-extrabold text-ink">{cat}</h2>
            <div className="mt-4 grid gap-5 md:grid-cols-2">
              {affiliateTools
                .filter((t) => t.category === cat)
                .map((t) => (
                  <div key={t.id} className="flex flex-col rounded-2xl border border-slate-200 p-6">
                    <h3 className="text-lg font-bold text-ink">{t.name}</h3>
                    <p className="mt-2 flex-1 text-sm text-slate-600">{t.description}</p>
                    <p className="mt-3 text-xs text-slate-500">
                      <strong>Best for:</strong> {t.bestFor} · <strong>Pricing:</strong> {t.pricing}
                    </p>
                    <a
                      href={t.url}
                      target="_blank"
                      rel="sponsored nofollow noopener noreferrer"
                      className="btn-primary mt-5 self-start text-sm"
                    >
                      Visit {t.name} →
                    </a>
                  </div>
                ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
