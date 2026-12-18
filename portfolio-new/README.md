# Fahmi Portfolio — New Site

A separate Astro + Cloudflare Workers portfolio application.

## Existing site remains untouched

This project lives in `portfolio-new/` so the original website at the repository root remains independent.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Cloudflare Workers setup

Create a new Worker connected to this same GitHub repository and configure:

- Root directory: `portfolio-new`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Build output is configured by `wrangler.jsonc`

Worker name in the included config: `portfolio-fahmi-v2`.

## Image assets

The existing profile and project images are reused from the original site's public image paths at `https://portfolio-fahmi.puarada-fahmi.workers.dev/images/`. The original Worker must remain active for those image URLs to work.

## Content management

This first version uses the existing portfolio text and project data from the repository. Sanity CMS is not connected to this new app yet; its integration can be added separately once the intended Sanity content schema is confirmed.
