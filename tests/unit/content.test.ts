import { describe, expect, it } from "vitest";
import { mergeSiteContent } from "@/lib/content";
import { site } from "@/data/site";

const url = (img: { asset?: { _ref: string } }) => `https://cdn.sanity.io/${img.asset?._ref}.jpg`;

describe("Firm details from the CMS", () => {
  it("uses filled fields and keeps the defaults for empty ones", () => {
    const s = mergeSiteContent(
      { settings: { phone: " +91 98765 43210 ", email: "", city: "Lucknow", hours: "Mon to Sat, 10 to 7", about: "One.\r\n\r\nTwo." } },
      url,
      false,
    );
    expect(s.phone).toBe("+91 98765 43210");
    expect(s.email).toBe(site.email);
    expect(s.address.street).toBe(site.address.street);
    expect(s.hours).toBe("Mon to Sat, 10 to 7");
    expect(s.about).toBe("One.\n\nTwo.");
    expect(s).not.toHaveProperty("whatsapp");
    expect(s.name).toBe(site.name);
  });

  it("takes services and team from the CMS, skipping incomplete entries", () => {
    const s = mergeSiteContent(
      {
        services: [{ title: "Architecture", body: "Homes and offices." }, { title: "No body" }],
        team: [
          { name: "A. Kumar", role: "Principal architect", qualification: "B.Arch", photo: { asset: { _ref: "image-1" } } },
          { name: "No role" },
        ],
      },
      url,
      true,
    );
    expect(s.services).toEqual([{ title: "Architecture", body: "Homes and offices." }]);
    expect(s.team).toEqual([
      { name: "A. Kumar", role: "Principal architect", qualification: "B.Arch", photo: "https://cdn.sanity.io/image-1.jpg" },
    ]);
  });

  it("keeps default services while the CMS is empty, except in production", () => {
    expect(mergeSiteContent({ services: [] }, url, false).services).toHaveLength(site.services.length);
    expect(mergeSiteContent({ services: [] }, url, true).services).toEqual([]);
  });
});
