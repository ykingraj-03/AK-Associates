import { describe, expect, it } from "vitest";
import { enquirySchema, escapeHtml } from "@/lib/enquiry";

const base = {
  need: "New home",
  location: "Lucknow",
  budget: "Not sure yet",
  name: "Asha Verma",
  consent: true,
};

describe("enquirySchema", () => {
  it("accepts a phone number only", () => {
    expect(enquirySchema.safeParse({ ...base, phone: "+91 98765 43210" }).success).toBe(true);
  });
  it("accepts an email only", () => {
    expect(enquirySchema.safeParse({ ...base, email: "asha@example.com" }).success).toBe(true);
  });
  it("rejects when neither phone nor email is given", () => {
    expect(enquirySchema.safeParse(base).success).toBe(false);
  });
  it("rejects a bad phone number", () => {
    expect(enquirySchema.safeParse({ ...base, phone: "abc" }).success).toBe(false);
  });
  it("rejects without consent", () => {
    expect(enquirySchema.safeParse({ ...base, phone: "9876543210", consent: false }).success).toBe(false);
  });
  it("rejects a filled honeypot field", () => {
    expect(enquirySchema.safeParse({ ...base, phone: "9876543210", website: "http://spam" }).success).toBe(false);
  });
  it("rejects unknown option values", () => {
    expect(enquirySchema.safeParse({ ...base, phone: "9876543210", need: "Hack" }).success).toBe(false);
  });
});

describe("escapeHtml", () => {
  it("neutralises markup", () => {
    expect(escapeHtml(`<script>"x"&</script>`)).toBe("&lt;script&gt;&quot;x&quot;&amp;&lt;/script&gt;");
  });
});
