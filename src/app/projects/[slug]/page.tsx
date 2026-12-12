import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import SafeImage from "@/components/SafeImage";
import { getProject, getProjects } from "@/lib/projects";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};
  const cover = project.images[0];
  return pageMetadata({
    title: `${project.title}, ${project.location}`,
    description: `${project.summary} ${project.category} project in ${project.location} by ${site.name}.`,
    path: `/projects/${project.slug}`,
    image: cover ? { url: cover.src, alt: cover.alt } : undefined,
  });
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
  if (project.materials?.length) facts.push(["Materials", project.materials.join(", ")]);
  const gallery = project.images.slice(1);
  // CMS images are full URLs; local ones are paths under the site.
  const absolute = (src: string) => (src.startsWith("http") ? src : `${site.url}${src}`);

  return (
    <article className="mx-auto max-w-7xl px-6 pb-12 pt-16 md:px-10 md:pt-24">
      <Link href="/projects" className="link-underline inline-block py-1.5 text-sm text-ink-soft">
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

      {gallery.length > 0 && (
        <section aria-label={`More photos of ${project.title}`} className="mt-20 grid gap-8 md:grid-cols-2">
          {gallery.map((img) => (
            <figure key={img.src}>
              <Reveal variant="mask" className="relative aspect-[3/2] overflow-hidden bg-paper-2">
                <SafeImage src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </Reveal>
              {img.caption && <figcaption className="mt-2 text-sm text-ink-soft">{img.caption}</figcaption>}
            </figure>
          ))}
        </section>
      )}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.summary,
          url: `${site.url}/projects/${project.slug}`,
          ...(project.images.length ? { image: project.images.map((img) => absolute(img.src)) } : {}),
          dateCreated: project.year,
          genre: project.category,
          locationCreated: { "@type": "Place", name: project.location },
          creator: { "@type": "ArchitecturalFirm", "@id": `${site.url}/#firm`, name: site.name },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: site.url },
            { "@type": "ListItem", position: 2, name: "Projects", item: `${site.url}/projects` },
            { "@type": "ListItem", position: 3, name: project.title, item: `${site.url}/projects/${project.slug}` },
          ],
        }}
      />
    </article>
  );
}
