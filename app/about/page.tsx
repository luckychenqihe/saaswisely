import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/site.config";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "About",
  description: `Who's behind ${siteConfig.name} and how we test and review software.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader title={`About ${siteConfig.name}`} subtitle={siteConfig.tagline} />
      <div className="container-page py-12">
        <div className="mx-auto grid max-w-4xl gap-10 md:grid-cols-[180px_1fr]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={siteConfig.author.avatar} alt={siteConfig.author.name} className="h-44 w-44 rounded-2xl bg-slate-100 object-cover" />
          <div className="prose prose-slate max-w-none prose-headings:text-ink">
            <h2>Hi, I&apos;m {siteConfig.author.name}</h2>
            <p className="lead">{siteConfig.author.role} of {siteConfig.name}.</p>
            <p>
              I started {siteConfig.name} to help creators, solo builders, and small teams cut through the noise of modern
              software. New AI and SaaS tools launch every week, every landing page promises to &ldquo;10x your
              workflow,&rdquo; and most online reviews barely scratch the surface.
            </p>
            <p>
              As a content creator, I rely on AI and SaaS tools every single day — for researching topics, drafting scripts
              and articles, organizing production calendars, building websites, and growing an audience. Over time, I&apos;ve
              personally tested dozens of AI writing assistants, project managers, website builders, and marketing platforms.
              {siteConfig.name} is where I document what actually works in real-world creative workflows, what isn&apos;t
              worth the subscription, and how to choose the right stack wisely.
            </p>

            <h2>What you&apos;ll find here</h2>
            <ul>
              <li><strong>In-depth reviews</strong> of SaaS and AI tools, with real pros and cons.</li>
              <li><strong>Head-to-head comparisons</strong> to help you pick between popular options.</li>
              <li><strong>Practical guides</strong> on building and growing an online business.</li>
              <li><strong>A curated tool stack</strong> on the <Link href="/resources">Resources</Link> page.</li>
            </ul>

            <h2>How I review tools</h2>
            <ol>
              <li><strong>Hands-on testing</strong> — I sign up and use the product for real workflows, not just demos.</li>
              <li><strong>Pricing analysis</strong> — I look at what you actually pay as you grow, including hidden limits.</li>
              <li><strong>Comparison with alternatives</strong> — every tool is judged against its closest competitors.</li>
              <li><strong>Regular updates</strong> — software changes fast, so I revisit and update articles.</li>
            </ol>

            <h2>Editorial independence</h2>
            <p>
              Some links on this site are affiliate links, which means I may earn a commission if you buy through them — at
              no extra cost to you. This helps keep the site running. Commissions never decide my verdicts: I recommend
              tools based on quality and fit, and I&apos;ll point out a tool&apos;s weaknesses even if it has an affiliate
              program. Read the full <Link href="/affiliate-disclosure">affiliate disclosure</Link>.
            </p>

            <h2>Work with me</h2>
            <p>
              Are you a SaaS company interested in a review, partnership, or affiliate collaboration? I&apos;d love to hear
              from you at <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a> or via the{" "}
              <Link href="/contact">contact page</Link>.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
