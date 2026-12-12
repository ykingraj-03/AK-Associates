import { describe, expect, it } from "vitest";
import nextConfig from "../../next.config";

async function csp() {
  const rules = (await nextConfig.headers?.()) ?? [];
  const header = rules.flatMap((r) => r.headers).find((h) => h.key === "Content-Security-Policy");
  if (!header) throw new Error("Content-Security-Policy header missing");
  return Object.fromEntries(
    header.value.split(";").map((d) => {
      const [name, ...values] = d.trim().split(/\s+/);
      return [name, values];
    }),
  );
}

describe("Content-Security-Policy", () => {
  it("locks down plugins, base tag, framing and form targets", async () => {
    const p = await csp();
    expect(p["object-src"]).toEqual(["'none'"]);
    expect(p["base-uri"]).toEqual(["'self'"]);
    expect(p["frame-ancestors"]).toEqual(["'none'"]);
    expect(p["form-action"]).toEqual(["'self'"]);
    expect(p["default-src"]).toEqual(["'self'"]);
  });

  it("allows only Turnstile and Cloudflare Web Analytics as outside origins", async () => {
    const p = await csp();
    const outside = (list: string[]) => list.filter((v) => v.startsWith("http"));
    expect(outside(p["script-src"])).toEqual(["https://challenges.cloudflare.com", "https://static.cloudflareinsights.com"]);
    expect(p["frame-src"]).toEqual(["https://challenges.cloudflare.com"]);
    expect(p["connect-src"]).toEqual(["'self'", "https://cloudflareinsights.com"]);
  });

  it("does not allow eval outside development", async () => {
    const p = await csp();
    expect(p["script-src"]).not.toContain("'unsafe-eval'");
    expect(p).toHaveProperty("upgrade-insecure-requests");
  });
});
