// PLACEHOLDER project data. Replaced by the CMS (Sanity) once content exists.
// Shape must stay in sync with `Project` below and with studio/schemaTypes/project.ts (mapped in src/lib/sanity.ts).
export type ProjectStatus = "completed" | "ongoing";

export type Project = {
  slug: string;
  title: string;
  status: ProjectStatus;
  category: "Residential" | "Commercial" | "Institutional" | "Interior";
  location: string;
  year: string;
  areaSqft?: number;
  summary: string;
  description: string;
  /** Main materials, for example ["Exposed brick", "Teak"]. */
  materials?: string[];
  /** Image URLs. Empty means the placeholder block is shown. */
  images: { src: string; alt: string; caption?: string }[];
};

export const placeholderProjects: Project[] = [
  {
    slug: "courtyard-residence",
    title: "Courtyard Residence",
    status: "completed",
    category: "Residential",
    location: "Lucknow",
    year: "2024",
    areaSqft: 4200,
    summary: "A family home organised around a shaded central courtyard.",
    description:
      "Placeholder text. Describe the brief, the site, the design idea and the materials used. Two to four short paragraphs work best for readers and for search engines.",
    images: [{ src: "/images/courtyard-residence-1.jpg", alt: "Timber doors frame a tree in a shaded courtyard", caption: "AI-generated design study" }],
  },
  {
    slug: "riverside-office",
    title: "Riverside Office",
    status: "completed",
    category: "Commercial",
    location: "Kanpur",
    year: "2023",
    areaSqft: 18000,
    summary: "A daylight-led workplace with open floors and quiet edges.",
    description:
      "Placeholder text. Describe the brief, the site, the design idea and the materials used.",
    images: [{ src: "/images/riverside-office-1.jpg", alt: "Terracotta fins shade a glazed office beside a river", caption: "AI-generated design study" }],
  },
  {
    slug: "hillside-school",
    title: "Hillside School",
    status: "ongoing",
    category: "Institutional",
    location: "Dehradun",
    year: "2026",
    areaSqft: 52000,
    summary: "A campus of low buildings that follow the contour of the slope.",
    description:
      "Placeholder text. Describe the brief, the site, the design idea and current construction stage.",
    images: [{ src: "/images/hillside-school-1.jpg", alt: "Brick classroom wings step up a green hillside", caption: "AI-generated design study" }],
  },
  {
    slug: "lantern-house",
    title: "Lantern House",
    status: "ongoing",
    category: "Residential",
    location: "Lucknow",
    year: "2026",
    areaSqft: 3100,
    summary: "A compact urban house lit from above through a timber lantern.",
    description:
      "Placeholder text. Describe the brief, the site, the design idea and current construction stage.",
    images: [{ src: "/images/lantern-house-1.jpg", alt: "A compact house with a glowing rooftop lantern at dusk", caption: "AI-generated design study" }],
  },
];
