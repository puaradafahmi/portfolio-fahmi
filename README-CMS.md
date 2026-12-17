# Portfolio CMS setup

The Astro site reads published project documents from Sanity at request time. The Sanity Studio lives in `/sanity` and is deployed separately from the Cloudflare Worker.

## 1. Create Sanity project
1. Create a project at https://www.sanity.io/manage.
2. Copy its project ID.
3. In `sanity/`, copy `.env.example` to `.env` and set `SANITY_STUDIO_PROJECT_ID`.
4. Run `cd sanity && npm install && npm run dev`.
5. Deploy Studio with `npm run deploy` when ready.

Sanity datasets are public by default. This portfolio uses public, read-only GROQ queries, so no write token is placed in the Astro Worker or browser. Keep the Studio authenticated with your Sanity account.

## 2. Configure Cloudflare Worker variables
Set these Worker variables in the Cloudflare dashboard:
- `SANITY_PROJECT_ID`: project ID from Sanity.
- `SANITY_DATASET`: usually `production`.
- `SANITY_API_VERSION`: optional; defaults to `2025-01-01`.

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
Do not commit `sanity/.env`, Cloudflare API tokens, or Sanity write tokens. Set Worker variables through Cloudflare dashboard or Wrangler secrets/vars. No production deployment is triggered by this branch.
