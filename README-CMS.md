# Portfolio CMS setup

The Astro site reads published project documents from Sanity at request time. The Sanity Studio is isolated in `/sanity`, so it does not add CMS dependencies to the production Astro bundle.

## 1. Create Sanity project
1. Create a project at https://www.sanity.io/manage.
2. Copy its project ID.
3. In `sanity/`, copy `.env.example` to `.env` and set `SANITY_STUDIO_PROJECT_ID`.
4. Run `cd sanity && npm install && npm run dev`.
5. Deploy Studio with `npm run deploy` when ready.

For public read access, set the dataset to public in Sanity. Do not put a write token in the Astro app or browser.

## 2. Configure Cloudflare Worker variables
Set these Worker variables:
- `SANITY_PROJECT_ID`: project ID from Sanity.
- `SANITY_DATASET`: usually `production`.
- `SANITY_API_VERSION`: optional; defaults to `2025-01-01`.

The Worker reads these values from its runtime environment. No credentials are committed to Git.

## 3. Add project content
In Sanity Studio, create a Portfolio Project:
- title and URL slug
- category, year and short description
- cover image and image gallery
- Cloudflare Stream video UID (optional)

## 4. Cloudflare Stream
Upload the video in the Cloudflare dashboard under Stream. Copy the video UID and paste it into the corresponding Sanity project's `Cloudflare Stream video UID` field. The public video gallery uses Cloudflare's iframe player.

## 5. Routes
- `/gallery/images`: image-only gallery
- `/videos`: Cloudflare Stream video gallery
- `/works/<slug>`: project detail page

The home page's Selected Works section is connected to the same Sanity project data once its frontmatter is updated in the CMS integration commit.
