import { describe, expect, it } from "vitest";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/data/site";

describe("pageMetadata", () => {
  it("gives each page its own share title, URL and canonical", () => {
    const m = pageMetadata({ title: "Services", description: "What we do.", path: "/services" });
    expect(m.title).toBe("Services");
    expect(m.alternates?.canonical).toBe("/services");
    expect(m.openGraph).toMatchObject({ title: `Services | ${site.name}`, url: "/services", description: "What we do." });
    expect(m.twitter).toMatchObject({ card: "summary_large_image", title: `Services | ${site.name}` });
  });

  it("uses the site default title on the home page", () => {
    const m = pageMetadata({ description: site.description, path: "/" });
    expect(m.title).toBeUndefined();
    expect(m.openGraph?.title).toBe(site.defaultTitle);
  });

  it("falls back to the generated share image, or uses the page's own photo", () => {
    const fallback = pageMetadata({ title: "Studio", description: "x", path: "/about" });
    expect(fallback.openGraph?.images).toEqual([expect.objectContaining({ url: "/opengraph-image" })]);

    const own = pageMetadata({ title: "P", description: "x", path: "/projects/p", image: { url: "/images/p.jpg", alt: "P" } });
    expect(own.openGraph?.images).toEqual([{ url: "/images/p.jpg", alt: "P" }]);
    expect(own.twitter?.images).toEqual([{ url: "/images/p.jpg", alt: "P" }]);
  });
});
