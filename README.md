# AMACC — website redesign (client preview)

This is a **temporary preview build**, not the production site. It deploys
automatically to GitHub Pages on every push to `main`:

**https://nadz87.github.io/amacc-site-preview/**

## What this is

A rebuild of [amacc.com.my](https://www.amacc.com.my/) — corporate
secretarial, accounting, taxation and zakat services in Bandar Baru Bangi.
Built with [Astro](https://astro.build), Bahasa Melayu as the default
locale (`/`) with English secondary (`/en/`).

The full design direction, content migration, and decision log live outside
this repo in the working project — this folder is the buildable site only.

## Status

Design preview. Hero, trust strip, services, packages, and footer are
built. Not yet built: About, Insights (blog), Contact/consultation form.
Package/service detail pages are linked but not yet built (404 for now).

`<meta name="robots" content="noindex, nofollow">` is set deliberately —
this preview should never get indexed.

## Local development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # -> dist/
npm run preview  # serves the production build locally
```

## Deploy

Push to `main`. `.github/workflows/deploy.yml` builds and publishes to
GitHub Pages automatically — no manual steps.
