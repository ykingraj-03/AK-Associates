import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import SafeImage from "@/components/SafeImage";
import { getProject, getProjects } from "@/lib/projects";
import { site } from "@/data/site";

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: `${project.summary} ${project.category} project in ${project.location}.`,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const facts: [string, string][] = [
    ["Status", project.status === "ongoing" ? "Ongoing" : "Completed"],
    ["Type", project.category],
    ["Location", project.location],
    ["Year", project.year],
  ];
  if (project.areaSqft) facts.push(["Area", `${project.areaSqft.toLocaleString("en-IN")} sq ft`]);

  return (
    <article className="mx-auto max-w-7xl px-6 pb-12 pt-16 md:px-10 md:pt-24">
      <Link href="/projects" className="link-underline pb-1 text-sm text-ink-soft">
        ← All projects
      </Link>
      <h1 className="mt-10 max-w-4xl font-serif text-5xl leading-tight md:text-7xl">{project.title}</h1>
      <p className="mt-6 max-w-xl text-lg text-ink-soft">{project.summary}</p>

      <Reveal variant="mask" className="relative mt-16 aspect-[16/9] overflow-hidden bg-paper-2">
        {project.images[0] ? (
          <SafeImage src={project.images[0].src} alt={project.images[0].alt} fill priority sizes="100vw" className="object-cover" />
        ) : (
          <div className="ph absolute inset-0" role="img" aria-label={`${project.title} (image to be added)`} />
        )}
      </Reveal>
      {project.images[0]?.caption && <p className="mt-2 text-sm text-ink-soft">{project.images[0].caption}</p>}

      <div className="mt-16 grid gap-12 md:grid-cols-[1fr_2fr]">
        <dl className="grid grid-cols-2 gap-6 text-sm md:grid-cols-1">
          {facts.map(([k, v]) => (
            <div key={k} className="border-t border-line pt-3">
              <dt className="eyebrow">{k}</dt>
              <dd className="mt-1">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="max-w-2xl space-y-5 leading-8 text-ink-soft">
          {project.description.split("\n\n").map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </div>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.summary,
          dateCreated: project.year,
          locationCreated: { "@type": "Place", name: project.location },
          creator: { "@type": "Organization", name: site.name },
        }}
      />
    </article>
  );
}
