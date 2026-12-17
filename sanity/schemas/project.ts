import { defineField, defineType } from "sanity";

export const project = defineType({
  name: "project",
  title: "Portfolio Project",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Project title", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "slug", title: "URL slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: (Rule) => Rule.required() }),
    defineField({ name: "category", title: "Category", type: "string" }),
    defineField({ name: "year", title: "Year", type: "string" }),
    defineField({ name: "excerpt", title: "Short description", type: "text", rows: 3 }),
    defineField({ name: "description", title: "Project description", type: "array", of: [{ type: "block" }] }),
    defineField({ name: "coverImage", title: "Cover image", type: "image", options: { hotspot: true }, fields: [{ name: "alt", title: "Alternative text", type: "string" }] }),
    defineField({ name: "galleryImages", title: "Image gallery", type: "array", of: [{ type: "image", options: { hotspot: true }, fields: [{ name: "alt", title: "Alternative text", type: "string" }] }] }),
    defineField({ name: "cloudflareStreamUid", title: "Cloudflare Stream video UID", type: "string", description: "Upload the video to Cloudflare Stream, then paste its video UID here." }),
    defineField({ name: "videoTitle", title: "Video title", type: "string" }),
  ],
  preview: { select: { title: "title", subtitle: "category", media: "coverImage" } },
});
