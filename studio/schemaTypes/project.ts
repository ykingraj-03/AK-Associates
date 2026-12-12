import { defineArrayMember, defineField, defineType } from "sanity";

// One portfolio project. The website maps it to `Project` in src/data/projects.ts
// (see src/lib/sanity.ts); keep the two in step.
export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Web address",
      type: "slug",
      description: "Part of the page address, for example courtyard-residence. Click Generate.",
      options: { source: "title", maxLength: 80 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "status",
      type: "string",
      options: { list: [{ title: "Completed", value: "completed" }, { title: "Ongoing", value: "ongoing" }], layout: "radio" },
      initialValue: "completed",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "category",
      type: "string",
      options: { list: ["Residential", "Commercial", "Institutional", "Interior"] },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "location",
      type: "string",
      description: "Area and city, for example Gomti Nagar, Lucknow. No house numbers.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "year",
      type: "string",
      description: "Year completed, or year started if ongoing.",
      validation: (r) => r.required().regex(/^\d{4}$/, { name: "year" }),
    }),
    defineField({ name: "areaSqft", title: "Built-up area (sq ft)", type: "number", validation: (r) => r.positive() }),
    defineField({
      name: "summary",
      title: "One-line summary",
      type: "string",
      description: "Shown on the project card. About 10 to 15 words.",
      validation: (r) => r.required().max(140),
    }),
    defineField({
      name: "description",
      type: "text",
      rows: 10,
      description: "2 to 4 short paragraphs: the brief, the site, the design idea, materials. Leave an empty line between paragraphs.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "materials",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
      description: "For example: exposed brick, teak, Kota stone.",
    }),
    defineField({
      name: "images",
      title: "Photos",
      type: "array",
      description: "The first photo is the cover. Landscape, at least 2000 px wide. Aim for 3 or more.",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Describe the photo",
              type: "string",
              description: "What it shows, for people using screen readers and for Google. For example: Brick courtyard with a neem tree at dusk.",
              validation: (r) => r.required(),
            }),
            defineField({
              name: "caption",
              type: "string",
              description: "Optional. Write \"3D render\" for renders so visitors know it is not a photo.",
            }),
          ],
        }),
      ],
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: "order",
      title: "Sort order",
      type: "number",
      description: "Lower numbers show first. Leave empty to sort by year, newest first.",
    }),
  ],
  orderings: [
    { title: "Sort order", name: "orderAsc", by: [{ field: "order", direction: "asc" }, { field: "year", direction: "desc" }] },
  ],
  preview: {
    select: { title: "title", location: "location", year: "year", media: "images.0" },
    prepare: ({ title, location, year, media }) => ({ title, subtitle: [location, year].filter(Boolean).join(", "), media }),
  },
});
