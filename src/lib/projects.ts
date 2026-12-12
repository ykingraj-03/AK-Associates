import { placeholderProjects, type Project } from "@/data/projects";
import { fetchSanityProjects, sanityConfigured } from "@/lib/sanity";

// Data access layer. Pages call ONLY these functions, never the data file or
// the CMS directly; no page needs to change when the source changes.
// - No Sanity project ID: placeholder data (local work, CI, the GitHub Pages demo).
// - Sanity connected: projects published in the Studio. While the CMS is still
//   empty, previews keep the placeholders; production never shows them.
let cache: Promise<Project[]> | undefined;

async function load(): Promise<Project[]> {
  if (!sanityConfigured) return placeholderProjects;
  const projects = await fetchSanityProjects();
  if (projects.length === 0 && process.env.NEXT_PUBLIC_ENV !== "production") return placeholderProjects;
  return projects;
}

export async function getProjects(): Promise<Project[]> {
  cache ??= load();
  return cache;
}

export async function getProject(slug: string): Promise<Project | undefined> {
  const all = await getProjects();
  return all.find((p) => p.slug === slug);
}
