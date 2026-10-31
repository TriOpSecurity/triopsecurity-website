# TriOpSecurity — Corporate Website

A professional, responsive corporate website for **TriOpSecurity**, a cybersecurity
startup building offensive security tools and delivering VAPT services. This is a
static, frontend-only marketing/information website — it has **no backend, no database,
no contact form, and no scanning or authentication functionality**, and deploys cleanly
to GitHub Pages.

## Technology stack

- **React 18** + **TypeScript**
- **Vite 6** (build tool)
- **Tailwind CSS 3** (styling + design tokens)
- **Framer Motion** (restrained, reduced-motion-aware animations)
- **Lucide React** (icons)
- **React Router (HashRouter)** for reliable static-host routing
- **GitHub Actions → GitHub Pages** for hosting

## Prerequisites

- **Node.js 18+** (Node 20 recommended; CI uses 20)
- **npm 9+**

## Installation

```bash
npm install
```

## Local development

```bash
npm run dev        # start the dev server (default: http://localhost:5173)
```

## Production build

```bash
npm run build      # type-check (tsc) + build to dist/
npm run preview    # preview the production build locally
npm run lint       # type-check only (tsc --noEmit)
```

The build outputs to `dist/` with **relative asset paths** (`base: './'` in
`vite.config.ts`), so it works at any GitHub Pages project URL without hardcoding the
repository name.

## Project structure

```text
├── public/              # static assets copied verbatim (favicon, robots.txt, sitemap, og-image)
├── src/
│   ├── components/
│   │   ├── layout/      # Navbar, Footer, PageLayout, LegalPage, ScrollManager
│   │   ├── home/        # Home page sections (Hero, CoreCapabilities, …)
│   │   ├── products/    # ProductCard, ProductDetail
│   │   └── ui/          # Button, Card, Badge, Logo, Reveal, SectionHeading, …
│   ├── pages/           # One component per route
│   ├── data/            # ⭐ Central configuration — edit company info here
│   ├── hooks/           # useDocumentMeta, useScrollToHash, useReducedMotion
│   ├── lib/             # cn() + icon registry
│   ├── App.tsx          # Router + routes
│   └── main.tsx         # Entry point
├── .github/workflows/deploy.yml   # CI build + Pages deploy
├── vite.config.ts
└── tailwind.config.js
```

## Updating company information

All company-specific content lives in **`src/data/`** — edit these files and the whole
site updates:

| File | What it controls |
| --- | --- |
| `src/data/company.ts` | Company name, email(s), phone, location, socials, domain |
| `src/data/products.ts` | Products, their **status badges**, and solution categories |
| `src/data/services.ts` | Services, scope, deliverables, engagement approach |
| `src/data/pricing.ts` | Pricing sections and tiers (prices default to "Contact for Pricing") |
| `src/data/capabilities.ts` | Home-page capability cards and company principles |
| `src/data/navigation.ts` | Nav and legal link labels/paths |

**Product status badges** are fully configurable via the `status` field on each product:
`'available' | 'in-testing' | 'in-development' | 'planned'`.

Fields left as `null` (e.g. `phone`, `location`, unconfirmed socials) are automatically
**hidden** from the site, so nothing is fabricated.

## GitHub repository setup

```bash
git init
git add .
git commit -m "Initial commit: TriOpSecurity website"
git branch -M main
git remote add origin https://github.com/<your-org>/<your-repo>.git
git push -u origin main
```

## GitHub Pages deployment

1. Push the repository to GitHub (see above).
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The included workflow (`.github/workflows/deploy.yml`) builds on every push to `main`
   and deploys `dist/` to Pages automatically. It also copies `index.html` to `404.html`
   so direct visits to any path boot the app.
5. The live URL appears in **Settings → Pages** and in the workflow run summary — typically
   `https://<user>.github.io/<repo>/`.

To deploy an update, just push to `main`:

```bash
git add .
git commit -m "Update content"
git push
```

## Custom domain

1. In **Settings → Pages → Custom domain**, enter your domain (e.g. `www.triopsecurity.com`)
   and save. This creates a `CNAME` file in the deployment.
2. At your DNS provider, add the records GitHub shows:
   - **Apex domain** (`example.com`): four `A` records to GitHub Pages IPs
     (`185.199.108.153`, `.109.153`, `.110.153`, `.111.153`), or an `ALIAS`/`ANAME` to
     `<user>.github.io`.
   - **Subdomain** (`www.example.com`): a `CNAME` to `<user>.github.io`.
3. Wait for DNS to propagate, then enable **Enforce HTTPS** in Settings → Pages.
4. Once the domain is confirmed, update `productionDomain` in `src/data/company.ts` and the
   `REPLACE_WITH_PRODUCTION_DOMAIN` placeholders in `index.html`, `public/robots.txt`, and
   `public/sitemap.xml` for correct canonical/SEO URLs.

> If you set a custom domain in the GitHub UI, add a `public/CNAME` file containing the
> domain so it survives rebuilds, or re-enter it after deploys.

## HTTPS

GitHub Pages provisions a free TLS certificate automatically. After the first successful
deployment, enable **Enforce HTTPS** in **Settings → Pages**.

## Notes on content accuracy

This site deliberately avoids fabricated claims — no fake customers, logos, testimonials,
certifications, statistics, prices, or contact details. Unconfirmed values are configured
as placeholders (clearly marked) or hidden. Replace placeholder product names and the
production domain when the company confirms them.
