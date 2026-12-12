import { defineField, defineType } from "sanity";

export const teamMember = defineType({
  name: "teamMember",
  title: "Team member",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", type: "string", description: "For example: Principal architect.", validation: (r) => r.required() }),
    defineField({ name: "qualification", type: "string", description: "Optional. For example: B.Arch, M.Plan." }),
    defineField({ name: "bio", title: "One line about them", type: "string", validation: (r) => r.max(160) }),
    defineField({
      name: "photo",
      type: "image",
      description: "Portrait, chest up, same background as the rest of the team.",
      options: { hotspot: true },
    }),
    defineField({ name: "order", title: "Sort order", type: "number", description: "Lower numbers show first." }),
  ],
  orderings: [{ title: "Sort order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "role", media: "photo" } },
});
