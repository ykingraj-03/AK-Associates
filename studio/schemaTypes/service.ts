import { defineField, defineType } from "sanity";

export const service = defineType({
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "body",
      title: "Description",
      type: "text",
      rows: 3,
      description: "One or two sentences.",
      validation: (r) => r.required().max(300),
    }),
    defineField({ name: "order", title: "Sort order", type: "number", description: "Lower numbers show first." }),
  ],
  orderings: [{ title: "Sort order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
});
