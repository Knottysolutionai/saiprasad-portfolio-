# Sai Prasad — Portfolio Website

Plain HTML, CSS and JavaScript. No build step.

## Files
- `index.html` — page structure, SEO tags and schema
- `css/style.css` — all styles (colours at the top in `:root`)
- `js/main.js` — all editable content at the top (clients, projects, services, FAQ, testimonials) + smooth scroll and animations
- `assets/` — your photo and the social share image
- `robots.txt`, `sitemap.xml`, `llms.txt` — SEO / AI search files
- Smooth scrolling uses Lenis (loaded from jsdelivr); without it the page falls back to normal smooth scroll.

## Before going live — fill these in
1. Replace every `https://www.yourdomain.com` (index.html, robots.txt, sitemap.xml) with your real domain.
2. `js/main.js` → `projects`: add each client's real result in `result: ""`. Add Techkeymonk's industry in `type`. Client names go in `clients`.
3. `js/main.js` → `testimonials`: add real client/student reviews. The section appears automatically.
4. New certificates: add the image to `assets/certificates/` and a line to `certs` in `js/main.js`.
5. `index.html` → paste your Google Search Console verification tag and GA4 / GTM code (spots are marked).
6. Contact form: create a free form at https://formspree.io, then paste its URL into `action=""` on the `<form id="form">`.

## Change colours or fonts
Edit `--accent`, `--bg`, `--head`, `--body` at the top of `css/style.css`.

## Deploy
- **Netlify / Vercel:** drag the whole folder into the dashboard.
- **Hostinger / cPanel:** upload everything into `public_html`.
After deploying, submit `sitemap.xml` in Google Search Console.
