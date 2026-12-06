// Single source of truth for firm details.
// EVERYTHING here is a PLACEHOLDER until the client supplies real details.
export const site = {
  name: "AK & Associates",
  shortName: "AK & Associates",
  tagline: "Architecture, interiors and planning",
  /** Default page title; carries the local search phrase. */
  defaultTitle: "AK & Associates | Architects in Lucknow",
  description:
    "AK & Associates is an architecture and interior design practice in Lucknow, designing homes, workplaces and public buildings with clarity, craft and care.",
  /** Places the firm works in, for local search structured data. */
  areaServed: ["Lucknow", "Uttar Pradesh"],
  // TODO(client): replace with the real production domain.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  email: "hello@example.com",
  phone: "+91 00000 00000",
  address: {
    street: "Placeholder Street",
    city: "Lucknow",
    region: "Uttar Pradesh",
    postalCode: "000000",
    country: "IN",
  },
  nav: [
    { href: "/projects", label: "Projects" },
    { href: "/services", label: "Services" },
    { href: "/about", label: "Studio" },
    { href: "/contact", label: "Contact" },
  ],
  services: [
    {
      title: "Architecture",
      body: "Concept to completion for residences, offices and institutions, with design that fits the site and the people who use it.",
    },
    {
      title: "Interior design",
      body: "Spaces planned and detailed together with the building, from layouts and materials to lighting and furniture.",
    },
    {
      title: "Planning and approvals",
      body: "Drawings, statutory approvals and coordination with consultants so projects move without surprises.",
    },
    {
      title: "Site supervision",
      body: "Regular on-site review so what is built matches what was designed, on schedule and on budget.",
    },
  ],
} as const;
