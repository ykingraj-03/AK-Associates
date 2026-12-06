// PLACEHOLDER project data. Replaced by the CMS (Sanity) once content exists.
// Shape must stay in sync with `Project` below and with sanity/schemas/project.ts.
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
  /** Image URLs. Empty means the placeholder block is shown. */
  images: { src: string; alt: string }[];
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
    images: [{ src: "/images/courtyard-residence-1.jpg", alt: "Courtyard Residence exterior" }],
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
    images: [{ src: "/images/riverside-office-1.jpg", alt: "Riverside Office exterior" }],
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
    images: [{ src: "/images/hillside-school-1.jpg", alt: "Hillside School exterior" }],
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
    images: [{ src: "/images/lantern-house-1.jpg", alt: "Lantern House exterior" }],
  },
];
