import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description: `How ${siteConfig.name} uses affiliate links and earns commissions.`,
  alternates: { canonical: "/affiliate-disclosure" },
};

export default function AffiliateDisclosurePage() {
  return (
    <LegalPage title="Affiliate Disclosure">
      <p>
        {siteConfig.name} ({siteConfig.url}) is a reader-supported website. In accordance with the U.S. Federal Trade
        Commission (FTC) guidelines and similar rules in other countries, we want to be fully transparent about how we earn
        money.
      </p>
      <h2>What are affiliate links?</h2>
      <p>
        Some of the links on this website are &ldquo;affiliate links.&rdquo; If you click one of these links and then sign up
        for or purchase a product, we may receive a commission from the company. <strong>This comes at no additional cost to
        you</strong> — the price you pay is the same (and sometimes lower, when we can secure an exclusive discount).
      </p>
      <h2>Which programs do we participate in?</h2>
      <p>
        We participate in affiliate programs run directly by software companies and through affiliate networks such as
        PartnerStack, Impact, CJ, ShareASale, and others. Affiliate links are marked with{" "}
        <code>rel=&quot;sponsored&quot;</code> as recommended by search engines.
      </p>
      <h2>Our editorial promise</h2>
      <ul>
        <li>We only recommend products we have used, tested, or thoroughly researched.</li>
        <li>Affiliate commissions never influence our ratings, rankings, or verdicts.</li>
        <li>We cover tools that do not have affiliate programs when they are the best fit for readers.</li>
        <li>We clearly point out the downsides and limitations of every product we review.</li>
      </ul>
      <h2>Questions?</h2>
      <p>
        If you have any questions about this disclosure, contact us at{" "}
        <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.
      </p>
    </LegalPage>
  );
}
