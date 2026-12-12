import { describe, expect, it } from "vitest";
import { toProject } from "@/lib/sanity";

const url = (img: { asset?: { _ref: string } }) => `https://cdn.sanity.io/images/x/production/${img.asset?._ref}.jpg`;

describe("Sanity project mapping", () => {
  it("maps a complete document to the Project shape", () => {
    const p = toProject(
      {
        slug: "sharma-residence",
        title: "Sharma Residence",
        status: "ongoing",
        category: "Residential",
        location: "Gomti Nagar, Lucknow",
        year: "2025",
        areaSqft: 4200,
        summary: "A home around a courtyard.",
        description: "First.\r\n\r\nSecond.\n",
        materials: ["Brick", "Teak"],
        images: [
          { alt: "Courtyard at dusk", caption: "3D render", asset: { _ref: "image-a" } },
          { alt: "Living room", asset: { _ref: "image-b" } },
        ],
      },
      url,
    );
    expect(p).toEqual({
      slug: "sharma-residence",
      title: "Sharma Residence",
      status: "ongoing",
      category: "Residential",
      location: "Gomti Nagar, Lucknow",
      year: "2025",
      areaSqft: 4200,
      summary: "A home around a courtyard.",
      description: "First.\n\nSecond.",
      materials: ["Brick", "Teak"],
      images: [
        { src: "https://cdn.sanity.io/images/x/production/image-a.jpg", alt: "Courtyard at dusk", caption: "3D render" },
        { src: "https://cdn.sanity.io/images/x/production/image-b.jpg", alt: "Living room" },
      ],
    });
  });

  it("drops documents without a slug or title, and images without a file", () => {
    expect(toProject({ title: "No slug" }, url)).toBeNull();
    const p = toProject({ slug: "a", title: "A", images: [{ alt: "empty" }] }, url);
    expect(p?.images).toEqual([]);
    expect(p?.status).toBe("completed");
    expect(p?.category).toBe("Residential");
  });
});
