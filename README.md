# Portfolio / CV website

Personal portfolio for Shubham Jha. Built with [Astro](https://astro.build) and plain CSS. It outputs static HTML, so any static host works.

## Features

- Editorial design with light and dark themes. The first visit follows the visitor's OS setting, the choice is remembered, and switching themes plays a circular reveal animation.
- Command palette: <kbd>Ctrl</kbd>/<kbd>⌘</kbd>+<kbd>K</kbd>, or the "Menu" button on mobile. It jumps to sections, switches theme, copies your email and opens LinkedIn.
- Hero with an animated name, an arch-framed portrait that tilts with the pointer, a rotating "open to opportunities" badge and a live IST clock.
- Count-up stats, an experience timeline drawn as you scroll, a keyboard-accessible skills explorer and colour-blocked work cards.
- "Get in touch" form that emails you through Web3Forms. It still works with JavaScript off.
- The portrait is optimised at build time: the 1.8 MB PNG becomes responsive WebP at 5–35 KB.

## Run locally

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # production build into dist/
npm run preview   # serve dist/
```

## Edit before going live

| What | Where |
|---|---|
| Email, phone, LinkedIn, GitHub, CV download | `src/config.ts` |
| **Contact form key** (required to receive messages) | `src/config.ts` → `web3formsKey` |
| Naming client companies (e.g. the airline) | `src/config.ts` → `showClientNames` |
| Experience, skills, work, awards, certifications, languages, stats | `src/data/cv.ts` |
| Portrait | `src/assets/headshot-bw.png` (transparent B&W cutout, used on the site). The original colour photo can sit beside it as `src/assets/headshot.png`; it is git-ignored so it is never published. Any transparent PNG of a similar ratio works. |
| Certification badge | `src/assets/cca-f-badge.png` (shown in the hero chip and the Certifications section) |
| Colours and fonts | `src/styles/global.css` (theme tokens at the top) |

**Contact form:** get a free key at https://web3forms.com (it is emailed to the address you register), paste it into `web3formsKey`, rebuild, then send yourself a test message from the live site.

**Privacy defaults:** the phone number is left empty so it isn't published (scrapers harvest numbers from websites). Client company names are off (`showClientNames: false`), so the airline role reads "Airline client". Turn either on only if you're comfortable publishing it, and check your employment or NDA terms for client names.

**Download CV button:** export your CV as a PDF, put it in `public/` (e.g. `public/Shubham_Jha_CV.pdf`) and set `resumeUrl: '/Shubham_Jha_CV.pdf'`. On a GitHub project page, use the repo path, e.g. `'/portfolio-website/Shubham_Jha_CV.pdf'`. Remember that the PDF will include whatever contact details are on your CV.

## Deploy

### GitHub Pages

`.github/workflows/deploy.yml` builds and deploys on every push to `main`, and sets the URL and sub-path automatically.

1. Create a repo. Name it `<username>.github.io` for `https://<username>.github.io/`, or any name for `https://<username>.github.io/<repo>/`.
2. Push:
   ```bash
   git init -b main
   git add .
   git commit -m "Portfolio"
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Source: GitHub Actions**. The site goes live when the Actions run finishes.

### Cloudflare Pages

Go to **Workers & Pages → Create → Pages → Connect to Git** and use these settings:

- Framework preset: Astro
- Build command: `npm run build`
- Output directory: `dist`
- Environment variables: `NODE_VERSION=20`, and `SITE_URL` = your live URL

Or run `npm run build` and upload the `dist/` folder directly.

After deploying, check the live URL with https://pagespeed.web.dev.

## Performance and accessibility

- CSS is inlined, the only font is one self-hosted serif (Latin subset, preloaded), and the page uses system fonts for body text.
- Sections below the fold use `content-visibility: auto`, and every animation uses transform or opacity only.
- The "reduce motion" setting turns off all animation.
- Both themes meet WCAG AA contrast, and the page has landmarks, a skip link and visible focus states. The skills tabs follow the ARIA tabs pattern, the command palette uses a native `<dialog>`, and the form has labelled fields with inline errors.

## Upgrading

This project is pinned to Astro 5.18 because this machine runs Node 20. `npm audit` reports Astro advisories fixed only in Astro 7. They concern server rendering, image endpoints and the dev server, none of which a static build like this uses. After installing Node 22 LTS, run `npm install astro@latest`, rebuild, and change `node-version` in the workflow to `22`.
