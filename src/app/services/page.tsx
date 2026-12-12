import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Reveal from "@/components/Reveal";
import { getSite } from "@/lib/content";
import SafeImage from "@/components/SafeImage";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description: "Architecture, interior design, planning approvals and site supervision in Lucknow from AK & Associates.",
  path: "/services",
});

export default async function ServicesPage() {
  const site = await getSite();
  return (
    <div className="mx-auto max-w-7xl px-6 pb-12 pt-16 md:px-10 md:pt-24">
      <p className="eyebrow mb-6">Services</p>
      <h1 className="mb-16 font-serif text-5xl leading-tight md:text-7xl">What we do</h1>
      <div className="relative overflow-hidden mb-10 aspect-[2/1] md:aspect-[4/1]">
        <SafeImage src="/images/hero-2.jpg" alt="Sunlight through a perforated brick arcade" fill sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover" />
      </div>
      <ol>
        {site.services.map((s, i) => (
          <li key={s.title} className="border-t border-line py-10">
            <Reveal className="grid gap-4 md:grid-cols-[6rem_1fr_2fr]">
              <span className="font-serif text-xl text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="font-serif text-3xl md:text-4xl">{s.title}</h2>
              <p className="max-w-xl leading-8 text-ink-soft">{s.body}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
