import { createClient, type SanityClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";
import type { Project } from "@/data/projects";

// Read-only connection to the Sanity CMS (content admin: the studio/ folder).
// Used only by src/lib/projects.ts. Content is fetched when the site is BUILT,
// so publishing in the Studio shows on the site after the next deploy.
// Without NEXT_PUBLIC_SANITY_PROJECT_ID the site keeps using the placeholder data.
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export const sanityConfigured = /^[a-z0-9-]+$/.test(projectId);

let client: SanityClient | undefined;
function getClient(): SanityClient {
  client ??= createClient({ projectId, dataset, apiVersion: "2026-12-01", useCdn: true, perspective: "published" });
  return client;
}

export type SanityImage = { alt?: string; caption?: string; asset?: { _ref: string } };

export type SanityProject = {
  slug?: string;
  title?: string;
  status?: string;
  category?: string;
  location?: string;
  year?: string;
  areaSqft?: number;
  summary?: string;
  description?: string;
  materials?: string[];
  images?: SanityImage[];
};

const PROJECTS_QUERY = `*[_type == "project" && defined(slug.current)]
  | order(coalesce(order, 9999) asc, year desc) {
    "slug": slug.current, title, status, category, location, year, areaSqft,
    summary, description, materials, images[]{ alt, caption, asset }
  }`;

const CATEGORIES = ["Residential", "Commercial", "Institutional", "Interior"] as const;

// Sanity document -> the Project shape the pages already use. Pure, so it is unit-tested.
// Images go out at most 2400 px wide; next/image (Cloudflare IMAGES) resizes from there.
export function toProject(doc: SanityProject, imageUrl: (img: SanityImage) => string): Project | null {
  if (!doc.slug || !doc.title) return null;
  const category = CATEGORIES.find((c) => c === doc.category) ?? "Residential";
  return {
    slug: doc.slug,
    title: doc.title,
    status: doc.status === "ongoing" ? "ongoing" : "completed",
    category,
    location: doc.location ?? "",
    year: doc.year ?? "",
    ...(typeof doc.areaSqft === "number" ? { areaSqft: doc.areaSqft } : {}),
    summary: doc.summary ?? "",
    description: (doc.description ?? "").replace(/\r\n/g, "\n").trim(),
    ...(doc.materials?.length ? { materials: doc.materials } : {}),
    images: (doc.images ?? [])
      .filter((img) => img.asset?._ref)
      .map((img) => ({
        src: imageUrl(img),
        alt: img.alt ?? doc.title ?? "",
        ...(img.caption ? { caption: img.caption } : {}),
      })),
  };
}

export async function fetchSanityProjects(): Promise<Project[]> {
  const builder = createImageUrlBuilder({ projectId, dataset });
  const docs = await getClient().fetch<SanityProject[]>(PROJECTS_QUERY);
  const toUrl = (img: SanityImage) => builder.image(img).width(2400).fit("max").url();
  return docs.map((d) => toProject(d, toUrl)).filter((p): p is Project => p !== null);
}

// Firm details, services and team in one request. Mapped and merged in src/lib/content.ts.
export type SanitySiteContent = {
  settings?: {
    phone?: string;
    whatsapp?: string;
    email?: string;
    street?: string;
    city?: string;
    postalCode?: string;
    mapsUrl?: string;
    hours?: string;
    instagram?: string;
    linkedin?: string;
    tagline?: string;
    founded?: string;
    about?: string;
    process?: string;
  } | null;
  services?: { title?: string; body?: string }[];
  team?: { name?: string; role?: string; qualification?: string; bio?: string; photo?: SanityImage | null }[];
};

const SITE_CONTENT_QUERY = `{
  "settings": *[_id == "siteSettings"][0]{
    phone, whatsapp, email, street, city, postalCode, mapsUrl, hours, instagram, linkedin,
    tagline, founded, about, process
  },
  "services": *[_type == "service"] | order(coalesce(order, 9999) asc, title asc){ title, body },
  "team": *[_type == "teamMember"] | order(coalesce(order, 9999) asc, name asc){
    name, role, qualification, bio, photo{ asset }
  }
}`;

export async function fetchSanitySiteContent(): Promise<{ content: SanitySiteContent; imageUrl: (img: SanityImage) => string }> {
  const builder = createImageUrlBuilder({ projectId, dataset });
  const content = await getClient().fetch<SanitySiteContent>(SITE_CONTENT_QUERY);
  return { content, imageUrl: (img) => builder.image(img).width(1200).fit("max").url() };
}
