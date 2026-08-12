# Deploy to Vercel (5 minutes)

## Option 1: CLI (Fastest)
```bash
npm i -g vercel
vercel
# Follow prompts, select "Next.js" when asked
# Your site will be live at: premierlaundrette.vercel.app
```

## Option 2: Web UI
1. Go to https://vercel.com/new
2. Select "Continue with GitHub"
3. Upload this repo (or connect GitHub account)
4. Click "Deploy"
5. Done — live URL appears instantly

## Option 3: Drag & Drop
1. Run: `npm run build && npm run export`
2. Drag `out/` folder to https://vercel.com/drag
3. Live in 30 seconds

---

## After Deploy
- Domain: Tell your registrar to point DNS to Vercel
- Analytics: Vercel auto-tracks (no setup needed)
- Updates: Push to GitHub → auto-redeploys

## Support
This is a **template** for Mint & Co. Reuse it for other local-service clients by:
1. Duplicating this folder
2. Updating `app/components/` text + colors in `globals.css`
3. Deploy same way

---
Built by **Mint & Co** (Web Design & Local SEO)
