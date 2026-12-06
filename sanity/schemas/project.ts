// Sanity document schema for a project. Mirrors `Project` in src/data/projects.ts.
// Not wired up yet; see sanity/README.md for the connection steps.
export const projectSchema = {
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    { name: "title", type: "string", validation: (r: { required: () => unknown }) => r.required() },
    { name: "slug", type: "slug", options: { source: "title" } },
    { name: "status", type: "string", options: { list: ["completed", "ongoing"], layout: "radio" } },
    { name: "category", type: "string", options: { list: ["Residential", "Commercial", "Institutional", "Interior"] } },
    { name: "location", type: "string" },
    { name: "year", type: "string" },
    { name: "areaSqft", type: "number" },
    { name: "summary", type: "text", rows: 2 },
    { name: "description", type: "text" },
    {
      name: "images",
      type: "array",
      of: [{ type: "image", options: { hotspot: true }, fields: [{ name: "alt", type: "string", title: "Alt text" }] }],
    },
  ],
};
