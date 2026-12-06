"use client";

import { useState } from "react";
import type { Project } from "@/data/projects";
import ProjectCard from "./ProjectCard";

const filters = [
  { id: "all", label: "All" },
  { id: "completed", label: "Completed" },
  { id: "ongoing", label: "Ongoing" },
] as const;

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const shown = filter === "all" ? projects : projects.filter((p) => p.status === filter);

  return (
    <div>
      <div role="group" aria-label="Filter projects" className="mb-12 flex gap-8 border-b border-line pb-4">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={`link-underline pb-1 text-sm tracking-wide ${filter === f.id ? "text-ink" : "text-ink-soft"}`}
            style={filter === f.id ? { backgroundSize: "100% 1px" } : undefined}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="grid gap-x-10 gap-y-20 md:grid-cols-2">
        {shown.map((p, i) => (
          <ProjectCard key={p.slug} project={p} priority={i < 2} />
        ))}
      </div>
      {shown.length === 0 ? <p className="text-ink-soft">No projects in this category yet.</p> : null}
    </div>
  );
}
