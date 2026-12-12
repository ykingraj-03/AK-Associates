import { afterEach, describe, expect, it } from "vitest";
import nextConfig from "../../next.config";

const original = process.env.NEXT_PUBLIC_SITE_URL;
afterEach(() => {
  process.env.NEXT_PUBLIC_SITE_URL = original;
});

describe("www redirect", () => {
  it("forwards www.<domain> to <domain> permanently, keeping the path", async () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://akassociates.ac";
    const rules = (await nextConfig.redirects?.()) ?? [];
    expect(rules).toEqual([
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.akassociates.ac" }],
        destination: "https://akassociates.ac/:path*",
        permanent: true,
      },
    ]);
  });

  it("adds nothing for local or missing site URLs", async () => {
    for (const url of ["http://localhost:3000", "", "not a url"]) {
      process.env.NEXT_PUBLIC_SITE_URL = url;
      expect((await nextConfig.redirects?.()) ?? []).toEqual([]);
    }
  });
});
