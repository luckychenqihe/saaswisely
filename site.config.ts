// ============================================================
//  SITE SETTINGS — edit this file to personalize your website
// ============================================================

export const siteConfig = {
  // Brand / site name shown in the header, titles, and footer
  name: "ToolStack Insider",
  // Short tagline under the logo and in search results
  tagline: "Honest reviews of the SaaS & AI tools that grow online businesses",
  description:
    "In-depth, hands-on reviews, comparisons, and guides for SaaS, AI, and productivity tools — helping founders, freelancers, and small teams choose the right software.",

  // Your Hostinger domain (no trailing slash). Update after you buy it.
  url: "https://www.yourdomain.com",

  // The author — appears on About page and article bylines
  author: {
    name: "Your Name",
    role: "Founder & Editor",
    bio: "I test SaaS and AI tools hands-on and write practical, no-fluff guides to help small businesses and creators pick software that actually saves time and money.",
    // Put a square photo at /public/images/avatar.jpg (or keep the placeholder)
    avatar: "/images/avatar.svg",
  },

  contactEmail: "hello@yourdomain.com",

  // Social profiles (leave "" to hide)
  social: {
    twitter: "",
    linkedin: "",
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
  legalUpdated: "December 3, 2026",
};

export type SiteConfig = typeof siteConfig;
