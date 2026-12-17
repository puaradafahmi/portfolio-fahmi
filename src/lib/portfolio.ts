export interface PortfolioImage {
  _key?: string;
  alt?: string;
  asset?: { url?: string };
}

export interface PortfolioProject {
  _id: string;
  title: string;
  slug: { current: string };
  category?: string;
  year?: string;
  excerpt?: string;
  description?: Array<{ _key?: string; children?: Array<{ text?: string }> }>;
  coverImage?: PortfolioImage;
  galleryImages?: PortfolioImage[];
  cloudflareStreamUid?: string;
  videoTitle?: string;
}

type RuntimeEnv = {
  SANITY_PROJECT_ID?: string;
  SANITY_DATASET?: string;
  SANITY_API_VERSION?: string;
};

const DEFAULT_SANITY_PROJECT_ID = "yk36jv33";
const DEFAULT_SANITY_DATASET = "production";
const DEFAULT_SANITY_API_VERSION = "2025-01-01";

const projectFields = `
  _id, title, slug, category, year, excerpt, description,
  "coverImage": coverImage { alt, "asset": asset->{url} },
  "galleryImages": galleryImages[] { _key, alt, "asset": asset->{url} },
  cloudflareStreamUid, videoTitle
`;

export async function getProjects(env?: RuntimeEnv): Promise<PortfolioProject[]> {
  const projectId = env?.SANITY_PROJECT_ID || DEFAULT_SANITY_PROJECT_ID;
  const dataset = env?.SANITY_DATASET || DEFAULT_SANITY_DATASET;
  const query = `*[_type == "project" && defined(slug.current)] | order(_createdAt desc) { ${projectFields} }`;
  const apiVersion = env?.SANITY_API_VERSION || DEFAULT_SANITY_API_VERSION;
  const url = `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}?query=${encodeURIComponent(query)}`;
  const response = await fetch(url, { headers: { Accept: "application/json" } });
  if (!response.ok) {
    console.error("Sanity query failed:", response.status, await response.text());
    return [];
  }
  const data = await response.json() as { result?: PortfolioProject[] };
  return data.result || [];
}

export async function getProjectBySlug(slug: string, env?: RuntimeEnv): Promise<PortfolioProject | null> {
  const projectId = env?.SANITY_PROJECT_ID || DEFAULT_SANITY_PROJECT_ID;
  const dataset = env?.SANITY_DATASET || DEFAULT_SANITY_DATASET;
  const query = `*[_type == "project" && slug.current == $slug][0] { ${projectFields} }`;
  const apiVersion = env?.SANITY_API_VERSION || DEFAULT_SANITY_API_VERSION;
  const params = new URLSearchParams({ query, ["$slug"]: slug });
  const response = await fetch(`https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}?${params}`, {
    headers: { Accept: "application/json" },
  });
  if (!response.ok) return null;
  const data = await response.json() as { result?: PortfolioProject | null };
  return data.result || null;
}

export function getRuntimeEnv(locals: App.Locals): RuntimeEnv {
  return (locals as App.Locals & { runtime?: { env?: RuntimeEnv } }).runtime?.env || {};
}
