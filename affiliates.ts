// ============================================================
//  AFFILIATE LINKS — one place to manage all partner links.
//  Replace each `url` with your real PartnerStack / affiliate link
//  once you are approved. Use them in articles as:
//    <AffiliateButton id="notion" />
// ============================================================

export type AffiliateTool = {
  id: string;
  name: string;
  url: string;
  category: string;
  description: string;
  pricing: string;
  bestFor: string;
};

export const affiliateTools: AffiliateTool[] = [
  {
    id: "notion",
    name: "Notion",
    url: "https://www.notion.so",
    category: "Productivity",
    description: "All-in-one workspace for docs, wikis, and project management.",
    pricing: "Free plan; paid from $10/user/mo",
    bestFor: "Docs, wikis, and flexible team knowledge bases",
  },
  {
    id: "clickup",
    name: "ClickUp",
    url: "https://clickup.com",
    category: "Project Management",
    description: "Feature-rich project management with tasks, docs, goals, and automations.",
    pricing: "Free plan; paid from $7/user/mo",
    bestFor: "Teams that want everything in one PM tool",
  },
  {
    id: "monday",
    name: "monday.com",
    url: "https://monday.com",
    category: "Project Management",
    description: "Visual work OS for managing projects, CRM, and workflows.",
    pricing: "Free plan (2 seats); paid from $9/seat/mo",
    bestFor: "Visual, non-technical teams",
  },
  {
    id: "jasper",
    name: "Jasper",
    url: "https://www.jasper.ai",
    category: "AI Writing",
    description: "AI content platform built for marketing teams and brand voice.",
    pricing: "From $39/mo",
    bestFor: "Marketing teams producing content at scale",
  },
  {
    id: "copyai",
    name: "Copy.ai",
    url: "https://www.copy.ai",
    category: "AI Writing",
    description: "AI-powered copywriting and go-to-market workflow automation.",
    pricing: "Free plan; paid from $49/mo",
    bestFor: "Sales & marketing copy and workflows",
  },
  {
    id: "webflow",
    name: "Webflow",
    url: "https://webflow.com",
    category: "Website Builder",
    description: "Visual website builder with professional design control and CMS.",
    pricing: "Free plan; site plans from $14/mo",
    bestFor: "Designers and marketers who want pixel control",
  },
  {
    id: "hostinger",
    name: "Hostinger",
    url: "https://www.hostinger.com",
    category: "Web Hosting",
    description: "Affordable domains, web hosting, and AI website builder.",
    pricing: "Hosting from ~$2.99/mo",
    bestFor: "Beginners and budget-friendly sites",
  },
  {
    id: "beehiiv",
    name: "beehiiv",
    url: "https://www.beehiiv.com",
    category: "Email & Newsletter",
    description: "Newsletter platform with built-in growth and monetization tools.",
    pricing: "Free up to 2,500 subscribers",
    bestFor: "Creators starting a newsletter",
  },
  {
    id: "descript",
    name: "Descript",
    url: "https://www.descript.com",
    category: "AI Video & Audio",
    description: "Edit videos and podcasts as easily as editing a text document, with AI studio sound and captions.",
    pricing: "Free plan; paid from $16/mo",
    bestFor: "YouTubers, podcasters, and talking-head tutorials",
  },
  {
    id: "synthesia",
    name: "Synthesia",
    url: "https://www.synthesia.io",
    category: "AI Video & Audio",
    description: "Create studio-quality videos with realistic AI avatars and voiceovers in 140+ languages.",
    pricing: "Free plan; paid from $18/mo",
    bestFor: "Explainer videos, training, and faceless SaaS demos",
  },
];

export function getTool(id: string): AffiliateTool | undefined {
  return affiliateTools.find((t) => t.id === id);
}
