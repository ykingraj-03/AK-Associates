import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import ProjectGrid from "@/components/ProjectGrid";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description: "Completed and ongoing architecture and interior projects by AK & Associates in Lucknow and Uttar Pradesh.",
  path: "/projects",
});

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <div className="mx-auto max-w-7xl px-6 pb-12 pt-16 md:px-10 md:pt-24">
      <p className="eyebrow mb-6">Portfolio</p>
      <h1 className="mb-16 font-serif text-5xl leading-tight md:text-7xl">Projects</h1>
      <ProjectGrid projects={projects} />
    </div>
  );
}
