// ============================================================
//  SITE SETTINGS — edit this file to personalize your website
// ============================================================

export const siteConfig = {
  // Brand / site name shown in the header, titles, and footer
  name: "SaaS Wisely",
  // Short tagline under the logo and in search results
  tagline: "Choose SaaS & AI tools wisely — honest reviews for creators and builders",
  description:
    "Hands-on reviews, comparisons, and practical guides for AI and SaaS software — helping content creators, founders, and small teams pick the right tools.",

  // Your Hostinger domain (no trailing slash).
  url: "https://www.saaswisely.com",

  // The author — appears on About page and article bylines
  author: {
    name: "Sam Wisely",
    role: "Founder & Content Creator",
    bio: "I'm a content creator who has tested and used dozens of AI and SaaS tools across writing, video, productivity, and marketing. I share honest, hands-on guides to help you choose software wisely.",
    // Put a square photo at /public/images/avatar.jpg (or keep the branded SVG)
    avatar: "/images/avatar.svg",
  },

  contactEmail: "hello@saaswisely.com",

  // Social profiles (leave "" to hide)
  social: {
    twitter: "",
    linkedin: "https://www.linkedin.com/in/qihechen",
    youtube: "",
    github: "",
  },

  // Newsletter form action URL (ConvertKit / Beehiiv / MailerLite). Leave "" to hide form.
  newsletterAction: "",

  // Top navigation
  nav: [
    { label: "Blog", href: "/blog" },
    { label: "Reviews", href: "/category/reviews" },
    { label: "Comparisons", href: "/category/comparisons" },
    { label: "Resources", href: "/resources" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  // Date shown at the top of the legal pages
  legalUpdated: "December 5, 2026",
};

export type SiteConfig = typeof siteConfig;
