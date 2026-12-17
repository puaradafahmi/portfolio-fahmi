# Fahmi Portfolio Studio

Run the CMS separately from the Astro Worker:

```bash
cp .env.example .env
# Edit .env and set SANITY_STUDIO_PROJECT_ID
npm install
npm run dev
```

Create a Sanity project at https://www.sanity.io/manage and use its project ID in `.env`. The Studio schema supports portfolio projects, Sanity-hosted cover/gallery images, rich-text descriptions, and a Cloudflare Stream video UID.

Deploy the Studio with `npm run deploy`. Configure its allowed origin in Sanity project API settings if required.
