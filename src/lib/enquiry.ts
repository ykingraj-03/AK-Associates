import { z } from "zod";

export const needOptions = [
  "New home",
  "Commercial or office",
  "Interior design",
  "Renovation",
  "Something else",
] as const;

export const budgetOptions = [
  "Under ₹50 lakh",
  "₹50 lakh to ₹1.5 crore",
  "Above ₹1.5 crore",
  "Not sure yet",
] as const;

const phoneRegex = /^[+]?[0-9\s()-]{7,18}$/;

// Shared by the chatbot (client-side check) and /api/enquiry (authoritative).
export const enquirySchema = z
  .object({
    need: z.enum(needOptions),
    location: z.string().trim().min(2).max(120),
    budget: z.enum(budgetOptions),
    message: z.string().trim().max(1000).optional().default(""),
    name: z.string().trim().min(2).max(80),
    phone: z.string().trim().regex(phoneRegex, "Enter a valid phone number").optional().or(z.literal("")),
    email: z.string().trim().email().max(160).optional().or(z.literal("")),
    consent: z.literal(true, { error: "Consent is required" }),
    // Honeypot: real visitors never see or fill this field.
    website: z.string().max(0).optional().default(""),
    turnstileToken: z.string().max(4096).optional().default(""),
  })
  .refine((v) => Boolean(v.phone) || Boolean(v.email), {
    message: "Please provide a phone number or an email address",
    path: ["phone"],
  });

export type EnquiryInput = z.infer<typeof enquirySchema>;

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
