import { placeholderProjects, type Project } from "@/data/projects";

// Data access layer. Pages call ONLY these functions, never the data file or
// the CMS directly. To switch to Sanity, change the bodies here (see
// sanity/README.md); no page needs to change.
export async function getProjects(): Promise<Project[]> {
  return placeholderProjects;
}

export async function getProject(slug: string): Promise<Project | undefined> {
  const all = await getProjects();
  return all.find((p) => p.slug === slug);
}
