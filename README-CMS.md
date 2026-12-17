# Portfolio CMS setup

The Astro site reads published project documents from the Sanity project `yk36jv33` at request time. The Sanity Studio lives in `/sanity` and is deployed separately from the Cloudflare Worker.

## 1. Run Sanity Studio
The project ID is already configured as `yk36jv33` and the dataset defaults to `production`.
1. In `sanity/`, optionally copy `.env.example` to `.env` if you want to override the defaults.
2. Run `cd sanity && npm install && npm run dev`.
3. Deploy Studio with `npm run deploy` when ready.

Sanity datasets are public by default. This portfolio uses public, read-only GROQ queries, so no write token is placed in the Astro Worker or browser. Keep the Studio authenticated with your Sanity account.

## 2. Cloudflare Worker
The Astro app already uses project ID `yk36jv33` and dataset `production` as safe public defaults. You can override them in the Cloudflare dashboard with Worker variables:
- `SANITY_PROJECT_ID`
- `SANITY_DATASET`
- `SANITY_API_VERSION` (defaults to `2025-01-01`)

The homepage and gallery routes are Worker-rendered so they can read Sanity content at request time.

## 3. Add project content
In Sanity Studio, create and publish a Portfolio Project:
- title and URL slug
- category, year and short description
- cover image and image gallery (upload directly into Sanity Assets)
- optional rich-text project description
- Cloudflare Stream video UID and video title

## 4. Upload video to Cloudflare Stream
For this first version, upload the video through the Cloudflare dashboard: open Stream > Videos, upload the file, then copy its video UID into the corresponding Sanity project's `Cloudflare Stream video UID` field. The website embeds the video using the Cloudflare Stream player. This avoids storing Cloudflare API credentials in the browser or in Sanity content.

## 5. Routes
- `/gallery/images`: separate image gallery
- `/videos`: separate Cloudflare Stream video gallery
- `/works/<slug>`: project detail page
- homepage Selected Works: reads the same published Sanity project documents

## 6. Security and deployment
The Sanity project ID is public configuration, not a secret. Do not commit Cloudflare API tokens or Sanity write tokens. No production deployment is triggered by this branch.
