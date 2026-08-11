# Premier Laundrette & Dry Cleaning Website

Professional, clean website for Premier Laundrette & Dry Cleaning in Isleworth, London.

## Stack
- **Framework:** Next.js 14
- **Styling:** CSS Modules + custom design system
- **Hosting:** Vercel (one-click deploy)

## Design Brief
See `DESIGN.md` for full design documentation.

### Key Features
- Mobile-responsive design
- Accessibility-first (WCAG 2.1 AA compliant)
- Fast performance (static export)
- Trust-focused design with real 5-star reviews
- Direct contact CTAs (phone, email, contact form)
- SEO-optimized

## Local Development
```bash
npm install
npm run dev
# Open http://localhost:3000
```

## Deploy to Vercel
1. Push to GitHub: `git push`
2. Import to Vercel: https://vercel.com/new
3. Select this repo
4. Deploy (no config needed)

## Files
- `app/page.tsx` — Main page
- `app/components/` — Reusable sections
- `app/globals.css` — Design system tokens
- `app/layout.tsx` — Meta tags and fonts

## Template Reuse (Mint & Co)
This site is built as a **reusable template** for Mint & Co's local-service clients:
- Extract `/app` to `templates/local-service-minimal/`
- Replace `Business.name`, hours, contact, services
- Same design system applies across all builds

## Status
✅ Live at: `premierlaundrette.vercel.app` (temporary)  
⏳ Awaiting domain: `premierlaundrette.co.uk` or `.com`

---
Built by **Mint & Co** — Web Design & Local SEO for Small Businesses
