import { site as base } from "@/data/site";
import { fetchSanitySiteContent, sanityConfigured, type SanityImage, type SanitySiteContent } from "@/lib/sanity";

// Firm details, services and team for the pages. Like src/lib/projects.ts:
// - No Sanity project ID: the defaults in src/data/site.ts (placeholders until launch).
// - Sanity connected: every filled field in "Firm details" replaces its default; services and
//   team come from the Studio. While those lists are empty, previews keep the defaults;
//   production shows only what is published.
export type TeamMember = { name: string; role: string; qualification?: string; bio?: string; photo?: string };

export type SiteContent = {
  name: string;
  shortName: string;
  tagline: string;
  defaultTitle: string;
  description: string;
  areaServed: readonly string[];
  url: string;
  email: string;
  phone: string;
  address: { street: string; city: string; region: string; postalCode: string; country: string };
  nav: readonly { href: string; label: string }[];
  whatsapp?: string;
  mapsUrl?: string;
  hours?: string;
  instagram?: string;
  linkedin?: string;
  founded?: string;
  /** Studio page text; paragraphs split on a blank line. Empty = placeholder copy. */
  about?: string;
  process?: string;
  services: { title: string; body: string }[];
  team: TeamMember[];
};

const defaults: SiteContent = { ...base, address: { ...base.address }, services: base.services.map((x) => ({ ...x })), team: [] };

const filled = (v: string | null | undefined): v is string => typeof v === "string" && v.trim() !== "";
const pick = (v: string | null | undefined) => (filled(v) ? v.trim() : undefined);
const text = (v: string | null | undefined) => (filled(v) ? v.replace(/\r\n/g, "\n").trim() : undefined);

// Pure, so it is unit-tested.
export function mergeSiteContent(
  cms: SanitySiteContent,
  imageUrl: (img: SanityImage) => string,
  isProduction: boolean,
): SiteContent {
  const s = cms.settings ?? {};
  const services = (cms.services ?? [])
    .filter((x) => filled(x.title) && filled(x.body))
    .map((x) => ({ title: x.title!.trim(), body: x.body!.trim() }));
  const team: TeamMember[] = (cms.team ?? [])
    .filter((m) => filled(m.name) && filled(m.role))
    .map((m) => ({
      name: m.name!.trim(),
      role: m.role!.trim(),
      ...(filled(m.qualification) ? { qualification: m.qualification.trim() } : {}),
      ...(filled(m.bio) ? { bio: m.bio.trim() } : {}),
      ...(m.photo?.asset?._ref ? { photo: imageUrl(m.photo) } : {}),
    }));

  const optional: Partial<SiteContent> = {};
  const add = (key: "whatsapp" | "mapsUrl" | "hours" | "instagram" | "linkedin" | "founded" | "about" | "process", v?: string) => {
    if (v !== undefined) optional[key] = v;
  };
  add("whatsapp", pick(s.whatsapp));
  add("mapsUrl", pick(s.mapsUrl));
  add("hours", pick(s.hours));
  add("instagram", pick(s.instagram));
  add("linkedin", pick(s.linkedin));
  add("founded", pick(s.founded));
  add("about", text(s.about));
  add("process", text(s.process));
  return {
    ...defaults,
    ...optional,
    tagline: pick(s.tagline) ?? defaults.tagline,
    email: pick(s.email) ?? defaults.email,
    phone: pick(s.phone) ?? defaults.phone,
    address: {
      ...defaults.address,
      street: pick(s.street) ?? defaults.address.street,
      city: pick(s.city) ?? defaults.address.city,
      postalCode: pick(s.postalCode) ?? defaults.address.postalCode,
    },
    services: services.length || isProduction ? services : defaults.services,
    team,
  };
}

let cache: Promise<SiteContent> | undefined;

async function load(): Promise<SiteContent> {
  if (!sanityConfigured) return defaults;
  const { content, imageUrl } = await fetchSanitySiteContent();
  return mergeSiteContent(content, imageUrl, process.env.NEXT_PUBLIC_ENV === "production");
}

/** Site details for server components and route handlers. Fetched once per build or worker. */
export function getSite(): Promise<SiteContent> {
  cache ??= load();
  return cache;
}
