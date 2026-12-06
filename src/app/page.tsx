import Link from "next/link";
import HeroTitle from "@/components/HeroTitle";
import Reveal from "@/components/Reveal";
import ProjectCard from "@/components/ProjectCard";
import SafeImage from "@/components/SafeImage";
import { getProjects } from "@/lib/projects";
import { site } from "@/data/site";

export default async function HomePage() {
  const projects = await getProjects();
  const featured = projects.slice(0, 2);

  return (
    <>
      <section className="mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-[1.25fr_1fr] md:px-10">
        <div>
          <p className="eyebrow mb-8">Architecture · Interiors · Planning</p>
          <HeroTitle lines={["Spaces shaped", "by light and place"]} accent="since day one" />
          <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-4">
            <Link href="/projects" className="bg-royal px-7 py-3.5 text-sm tracking-wide text-paper transition-colors hover:bg-royal-deep">
              View our projects
            </Link>
            <Link href="/contact" className="link-underline pb-1 text-sm tracking-wide">
              Talk to the studio
            </Link>
          </div>
        </div>

        {/* Hero photo: drop /public/images/hero.jpg in; shows a royal-blue panel until then */}
        <Reveal variant="mask" className="relative aspect-[4/5] w-full overflow-hidden bg-royal-deep">
          <SafeImage
            src="/images/hero.jpg"
            alt="Architectural detail of a completed building"
            fill
            priority
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover"
          />
          <div className="pointer-events-none absolute inset-3 border border-gold-bright/60" aria-hidden="true" />
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <Reveal>
          <p className="eyebrow mb-6">Selected work</p>
          <div className="gold-rule mb-8 w-24" />
          <h2 className="max-w-2xl font-serif text-4xl leading-tight md:text-6xl">
            Buildings that feel settled in their surroundings.
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-x-10 gap-y-20 md:grid-cols-2">
          {featured.map((p, i) => (
            <ProjectCard key={p.slug} project={p} priority={i === 0} />
          ))}
        </div>
        <div className="mt-16">
          <Link href="/projects" className="link-underline pb-1 text-sm tracking-wide">
            All projects, completed and ongoing
          </Link>
        </div>
      </section>

      <section className="bg-royal-deep text-paper">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-[1fr_2fr] md:px-10">
          <Reveal>
            <p className="eyebrow text-gold-bright">What we do</p>
          </Reveal>
          <ul className="grid gap-10 sm:grid-cols-2">
            {site.services.map((s) => (
              <li key={s.title}>
                <Reveal>
                  <h3 className="font-serif text-2xl text-gold-bright">{s.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-paper/80">{s.body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pt-28 text-center md:px-10">
        <Reveal>
          <p className="font-script text-4xl text-gold md:text-5xl">Have a project in mind?</p>
          <p className="mx-auto mt-4 max-w-md text-ink-soft">
            Tell us about it. Use the enquiry chat or write to us, and we will respond within a working day.
          </p>
          <Link href="/contact" className="mt-8 inline-block bg-royal px-8 py-3.5 text-sm tracking-wide text-paper transition-colors hover:bg-royal-deep">
            Contact the studio
          </Link>
        </Reveal>
      </section>
    </>
  );
}
