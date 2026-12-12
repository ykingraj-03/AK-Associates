import { defineField, defineType } from "sanity";

// Firm details: one document (see structure.ts). Must match the Google Business Profile.
export const siteSettings = defineType({
  name: "siteSettings",
  title: "Firm details",
  type: "document",
  groups: [
    { name: "contact", title: "Contact", default: true },
    { name: "about", title: "About the firm" },
  ],
  fields: [
    defineField({ name: "phone", type: "string", group: "contact", description: "With country code, for example +91 98765 43210." }),
    defineField({ name: "whatsapp", title: "WhatsApp number", type: "string", group: "contact", description: "Only if different from the phone number." }),
    defineField({ name: "email", type: "string", group: "contact", validation: (r) => r.email() }),
    defineField({ name: "street", title: "Street address", type: "string", group: "contact" }),
    defineField({ name: "city", type: "string", group: "contact", initialValue: "Lucknow" }),
    defineField({ name: "postalCode", title: "PIN code", type: "string", group: "contact", validation: (r) => r.regex(/^\d{6}$/, { name: "PIN code" }) }),
    defineField({ name: "mapsUrl", title: "Google Maps link", type: "url", group: "contact" }),
    defineField({ name: "hours", title: "Office hours", type: "string", group: "contact", description: "For example: Mon to Sat, 10 am to 7 pm." }),
    defineField({ name: "instagram", type: "url", group: "contact" }),
    defineField({ name: "linkedin", type: "url", group: "contact" }),
    defineField({ name: "tagline", title: "One-line description", type: "string", group: "about" }),
    defineField({ name: "founded", title: "Year founded", type: "string", group: "about" }),
    defineField({ name: "about", title: "About the firm", type: "text", rows: 6, group: "about", description: "3 to 5 sentences. Leave an empty line between paragraphs." }),
    defineField({ name: "process", title: "How a project works", type: "text", rows: 6, group: "about", description: "From first meeting to handover. Leave an empty line between paragraphs." }),
  ],
  preview: { prepare: () => ({ title: "Firm details" }) },
});
