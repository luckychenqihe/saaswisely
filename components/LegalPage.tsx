import PageHeader from "./PageHeader";
import { siteConfig } from "@/site.config";

export default function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <PageHeader title={title} subtitle={`Last updated: ${siteConfig.legalUpdated}`} />
      <div className="container-page py-12">
        <div className="prose prose-slate mx-auto max-w-3xl prose-headings:text-ink prose-a:text-brand-600">{children}</div>
      </div>
    </>
  );
}
