import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Reveal from "@/components/Reveal";
import SafeImage from "@/components/SafeImage";
import { getSite } from "@/lib/content";

const paragraphs = (text: string) => text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

// Shown until the team is added in the Studio (Team).
const placeholderRoles = ["Principal architect", "Senior architect", "Interior designer"];

export const metadata: Metadata = pageMetadata({
  title: "Studio",
  description: "About AK & Associates, an architecture studio in Lucknow: our approach, our people and how we work.",
  path: "/about",
});

export default async function AboutPage() {
  const site = await getSite();
  const intro = site.about
    ? paragraphs(site.about)
    : [
        "Placeholder copy. Introduce the firm: when it was founded, who leads it, the kind of work it is known for and the principles behind its design.",
      ];
  const process = site.process
    ? paragraphs(site.process)
    : [
        "Placeholder copy. Describe how a project moves from first conversation to handover, so a new client knows exactly what to expect.",
      ];
  return (
    <div className="mx-auto max-w-7xl px-6 pb-12 pt-16 md:px-10 md:pt-24">
      <p className="eyebrow mb-6">The studio</p>
      <h1 className="max-w-4xl font-serif text-5xl leading-tight md:text-7xl">
        Design that begins with the site and the people who will use it.
      </h1>
      <div className="mt-20 grid gap-12 md:grid-cols-[1fr_2fr]">
        <Reveal>
          <p className="font-script text-4xl text-accent">Our approach</p>
        </Reveal>
        <Reveal>
          <div className="max-w-2xl space-y-5 leading-8 text-ink-soft">
            {[...intro, ...process].map((para) => (
              <p key={para.slice(0, 32)}>{para}</p>
            ))}
          </div>
        </Reveal>
      </div>
      <Reveal variant="mask" className="relative mt-24 aspect-[3/2] overflow-hidden bg-paper-2 md:aspect-[3/1]">
          <SafeImage src="/images/studio-process.jpg" alt="Architectural model, drawings and material samples on a workbench" fill sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover" />
      </Reveal>
      <section className="mt-28">
        <p className="eyebrow mb-8">Team</p>
        <ul className="grid gap-10 sm:grid-cols-2 md:grid-cols-3">
          {site.team.length > 0
            ? site.team.map((m) => (
                <li key={m.name}>
                  <div className="relative aspect-[4/5] overflow-hidden bg-paper-2">
                    {m.photo ? (
                      <SafeImage src={m.photo} alt={`${m.name}, ${m.role}`} fill sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    ) : (
                      <div className="ph absolute inset-0" role="img" aria-label={`${m.name} (photo to be added)`} />
                    )}
                  </div>
                  <p className="mt-4 font-serif text-xl">{m.name}</p>
                  <p className="text-sm text-ink-soft">
                    {m.role}
                    {m.qualification ? `, ${m.qualification}` : ""}
                  </p>
                  {m.bio && <p className="mt-2 text-sm leading-6 text-ink-soft">{m.bio}</p>}
                </li>
              ))
            : placeholderRoles.map((role) => (
                <li key={role}>
                  <div className="ph relative aspect-[4/5]" role="img" aria-label={`${role} (photo to be added)`} />
                  <p className="mt-4 font-serif text-xl">Name to be added</p>
                  <p className="text-sm text-ink-soft">{role}</p>
                </li>
              ))}
        </ul>
      </section>
    </div>
  );
}
