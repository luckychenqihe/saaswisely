import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms and conditions for using ${siteConfig.name}.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use">
      <p>
        By accessing {siteConfig.url} (the &ldquo;Site&rdquo;), you agree to these Terms of Use. If you do not agree, please do
        not use the Site.
      </p>
      <h2>1. Content is for information only</h2>
      <p>
        All content on the Site — including reviews, comparisons, and guides — is provided for general informational
        purposes. While we work hard to keep information accurate and up to date, software features and pricing change
        frequently. Always verify details on the vendor&apos;s official website before purchasing.
      </p>
      <h2>2. No professional advice</h2>
      <p>Nothing on the Site constitutes legal, financial, tax, or other professional advice.</p>
      <h2>3. Affiliate links</h2>
      <p>
        The Site contains affiliate links. See our <a href="/affiliate-disclosure">Affiliate Disclosure</a> for details. Any
        purchase you make from a third party is solely between you and that third party.
      </p>
      <h2>4. Intellectual property</h2>
      <p>
        Unless otherwise noted, the text, graphics, and design of the Site are owned by {siteConfig.name}. You may share
        links and short quotes with attribution, but may not republish full articles without written permission. Product
        names and logos belong to their respective owners.
      </p>
      <h2>5. Third-party websites</h2>
      <p>We are not responsible for the content, policies, or practices of third-party websites linked from the Site.</p>
      <h2>6. Limitation of liability</h2>
      <p>
        The Site is provided &ldquo;as is&rdquo; without warranties of any kind. To the fullest extent permitted by law,{" "}
        {siteConfig.name} is not liable for any damages arising from your use of the Site or reliance on its content.
      </p>
      <h2>7. Changes</h2>
      <p>We may update these Terms at any time. Continued use of the Site means you accept the updated Terms.</p>
      <h2>8. Contact</h2>
      <p>
        Questions? Email <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.
      </p>
    </LegalPage>
  );
}
