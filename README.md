# Ahmed Hamdy — Static Web Mirror & CRO Marketing Edition

This workspace contains **two standalone, Vercel-ready static websites** built from `https://www.ahmedhamdy09.me/`:

## 1. `original-mirror/` — Exact Verbatim Static Copy of WordPress
- Complete static mirror of all **58 HTML pages** and **128 local assets** (CSS, JS, images, icons, `robots.txt`, `llms.txt`).
- All internal URLs rewritten to root-relative paths so it runs offline or on Vercel without touching the live WordPress instance.
- Includes `vercel.json` ready for instant deployment.

## 2. `upgraded-site/` — CRO & Performance Marketing Edition (Recommended for Vercel)
- **32 ultra-fast static pages** (Bilingual English `/` & Arabic RTL `/ar/`, Projects Archive, 14 CRO Case Study Pages, Blog Hub, 12 Playbook Articles, 404, `sitemap.xml`, `robots.txt`, `llms.txt`, `vercel.json`).
- Engineered around a **10-stage Conversion & Marketing Funnel** targeting E-Commerce Brand Owners, Media Buyers / Agencies, and High-Ticket Real Estate / B2B Leads:
  1. Zero-leak conversion navigation + availability pulse + scroll journey bar
  2. 5-second ROAS value proposition + live telemetry benchmark card
  3. Interactive Audience Self-Selection Router (dynamically tailors roadmap & brief)
  4. 4-Stage Ad-Spend Leak Diagnosis
  5. Interactive CRO & Ad-Spend ROI Calculator (attaches visitor metrics to WhatsApp brief)
  6. All 7 real live projects reframed as conversion case studies with local WebP mockups
  7. 4 Outcome-driven growth offers (Ad Landing Page Sprint, WooCommerce Store, CRO Rescue, Lead-Gen Portal)
  8. Predictable 4-step process + performance & tracking guarantee
  9. Authentic positioning + 6 objection-handling FAQs
  10. 3-tap Smart Project & Free Audit Launcher dispatching a formatted brief straight to WhatsApp (`+201553872075`) or Email (`contact@ahmedhamdy09.me`), with built-in `dataLayer` & `fbq` event hooks.

## Deploy to Vercel (30 Seconds)
1. **Option A (Vercel CLI)**:
   ```bash
   cd upgraded-site
   npx vercel --prod
   ```
2. **Option B (GitHub + Vercel Dashboard)**:
   - Push this folder to GitHub, import the repo in Vercel, and set **Root Directory** to `upgraded-site` (or `original-mirror` if deploying the verbatim backup).
   - Framework Preset: **Other** (pure static HTML/CSS/JS — zero build command needed).
