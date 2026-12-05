# SaaS Wisely: Affiliate Content Website

A fast, SEO-friendly affiliate/blog website for **saaswisely.com** (by **Sam Wisely**), built with **Next.js + MDX + Tailwind CSS**, designed to:
1. Get approved on **PartnerStack** (and other affiliate networks)
2. Publish articles, reviews, and comparisons for marketing

Hosted on **Vercel** (free) with a custom domain from **Hostinger**.

---

## Run it locally

```bash
npm install
npm run dev        # open http://localhost:3000
npm run build      # production build check
```

## Where to edit things

| What | File |
|---|---|
| Site name, tagline, your name, bio, email, social links, domain | `site.config.ts` |
| Affiliate links (replace with your PartnerStack links) | `affiliates.ts` |
| Your photo | put `avatar.jpg` in `public/images/` and update `author.avatar` in `site.config.ts` |
| About page story | `app/about/page.tsx` |
| Articles | `content/posts/*.mdx` |

## Writing a new article

Create a file in `content/posts/`, e.g. `my-new-post.mdx`:

```mdx
---
title: "My New Article Title"
description: "One-sentence summary shown in Google and on cards."
date: "2026-12-10"
category: "Reviews"          # Reviews | Comparisons | Guides | Best Of (or any new one)
tags: ["tag1", "tag2"]
featured: false              # true = shows in "Featured" on the homepage
---

Your content in **Markdown**...

<AffiliateButton id="notion" />
<ProductBox id="notion" rating={4.5} pros={["Pro 1"]} cons={["Con 1"]} verdict="..." />
<ComparisonTable ids={["notion", "clickup"]} />
<Callout type="tip">Helpful tip here</Callout>
```

The URL becomes `/blog/my-new-post`. Push to GitHub and Vercel redeploys automatically.

---

## Deploy: GitHub → Vercel → Hostinger domain

### 1. Push to GitHub
1. Create a free account at https://github.com and a **new empty repository** (e.g. `affiliate-site`).
2. In this folder run:
   ```bash
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/affiliate-site.git
   git push -u origin main
   ```

### 2. Deploy on Vercel
1. Sign up at https://vercel.com with your GitHub account.
2. Click **Add New → Project**, then import your `affiliate-site` repo.
3. Keep the defaults (Framework: Next.js) and click **Deploy**.
4. You'll get a live URL like `affiliate-site.vercel.app`.

### 3. Connect your Hostinger domain
1. In Vercel: **Project → Settings → Domains**. Add `yourdomain.com`, and also `www.yourdomain.com`.
2. In Hostinger hPanel: **Domains → (your domain) → DNS / Nameservers → DNS records**.
3. Add or edit these records, using the **exact values Vercel shows** if they differ:

   | Type | Name | Points to / Value | TTL |
   |---|---|---|---|
   | A | `@` | `76.76.21.21` | default |
   | CNAME | `www` | `cname.vercel-dns.com` | default |

   Delete any existing `A` record for `@` and any old `CNAME` for `www` (Hostinger's parking page) first.
4. Wait a few minutes to a few hours. Vercel shows ✅ "Valid Configuration" and issues HTTPS automatically.
5. Update `url` in `site.config.ts` to `https://www.yourdomain.com` (or the version you set as primary), then push again.

### 4. After launch
- Submit `https://yourdomain.com/sitemap.xml` to **Google Search Console**.
- Optional: turn on **Vercel → Analytics**.
- Set up a domain email (Hostinger email or Zoho) to match `contactEmail`.

---

## PartnerStack application checklist
- [ ] Real name/brand, photo, and personal story on the About page
- [ ] Contact email on your own domain
- [ ] At least 5–10 original articles (personalize the starter ones with your own experience and screenshots)
- [ ] Affiliate Disclosure, Privacy Policy, Terms pages ✅ (included)
- [ ] Site live on your custom domain with HTTPS
- [ ] Social profiles linked (LinkedIn / X / YouTube) in `site.config.ts`
- [ ] In your application, describe your audience, niche (SaaS / AI tools), and promotion methods (SEO articles, reviews, comparisons, newsletter)
