import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses, and protects your information.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This Privacy Policy explains how {siteConfig.name} (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) collects,
        uses, and protects information when you visit {siteConfig.url} (the &ldquo;Site&rdquo;).
      </p>
      <h2>1. Information we collect</h2>
      <ul>
        <li>
          <strong>Information you provide:</strong> such as your name and email address when you contact us or subscribe to
          our newsletter.
        </li>
        <li>
          <strong>Automatically collected information:</strong> such as browser type, device, pages visited, referring URLs,
          and approximate location, collected through analytics tools and server logs.
        </li>
      </ul>
      <h2>2. Cookies and tracking</h2>
      <p>
        We and our partners may use cookies and similar technologies to analyze traffic and to attribute purchases made
        through affiliate links. When you click an affiliate link, the partner company may place a cookie on your device to
        track the referral. You can disable cookies in your browser settings.
      </p>
      <h2>3. How we use information</h2>
      <ul>
        <li>To operate, maintain, and improve the Site and its content.</li>
        <li>To respond to your messages and send newsletters you requested (you may unsubscribe anytime).</li>
        <li>To understand how visitors use the Site through aggregated analytics.</li>
      </ul>
      <h2>4. Third-party services</h2>
      <p>
        We use third-party services that may process data on our behalf, including hosting (Vercel), analytics, email
        newsletter providers, and affiliate networks. These providers have their own privacy policies governing their use of
        your information. Links to third-party websites are not covered by this policy.
      </p>
      <h2>5. Data sharing</h2>
      <p>We do not sell your personal information. We share data only with service providers as described above or when required by law.</p>
      <h2>6. Your rights</h2>
      <p>
        Depending on where you live (for example under the GDPR or CCPA), you may have the right to access, correct, delete,
        or restrict the use of your personal data. To make a request, email{" "}
        <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.
      </p>
      <h2>7. Data security & retention</h2>
      <p>We take reasonable measures to protect your information and keep it only as long as necessary for the purposes described here.</p>
      <h2>8. Children&apos;s privacy</h2>
      <p>The Site is not directed to children under 13, and we do not knowingly collect their personal information.</p>
      <h2>9. Changes to this policy</h2>
      <p>We may update this policy from time to time. Changes will be posted on this page with an updated date.</p>
      <h2>10. Contact</h2>
      <p>
        Questions about this policy? Email <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.
      </p>
    </LegalPage>
  );
}
