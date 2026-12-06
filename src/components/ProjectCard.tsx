import Link from "next/link";
import type { Project } from "@/data/projects";
import Reveal from "./Reveal";
import SafeImage from "./SafeImage";

export default function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  const cover = project.images[0];
  return (
    <Reveal>
      <Link href={`/projects/${project.slug}`} className="group block">
        <div className="relative aspect-[4/5] overflow-hidden bg-paper-2">
          {cover ? (
            <SafeImage
              src={cover.src}
              alt={cover.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              priority={priority}
              className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <div className="ph absolute inset-0 transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]" role="img" aria-label={`${project.title} (image to be added)`} />
          )}
          <span className="absolute left-4 top-4 bg-paper/90 px-3 py-1 text-[0.68rem] uppercase tracking-[0.18em]">
            {project.status === "ongoing" ? "Ongoing" : "Completed"}
          </span>
        </div>
        {cover?.caption && <p className="mt-2 text-xs text-ink-soft">{cover.caption}</p>}
        <div className="mt-5 flex items-baseline justify-between gap-4">
          <h3 className="font-serif text-2xl md:text-3xl">{project.title}</h3>
          <span className="shrink-0 text-sm text-ink-soft">{project.year}</span>
        </div>
        <p className="mt-1 text-sm text-ink-soft">
          {project.category} · {project.location}
        </p>
      </Link>
    </Reveal>
  );
}
