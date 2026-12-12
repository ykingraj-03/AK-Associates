import { getProjects } from "@/lib/projects";
import { getSite } from "@/lib/content";

// /llms.txt: a plain-text summary of the firm for AI search tools (llmstxt.org).
// Built from the same data as the pages, so it never drifts from the site.
export const dynamic = "force-static";

export async function GET() {
  const [projects, site] = await Promise.all([getProjects(), getSite()]);
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `Based in ${site.address.city}, ${site.address.region}. Contact: ${site.email}, ${site.phone}.`,
    "",
    "## Services",
    ...site.services.map((s) => `- ${s.title}: ${s.body}`),
    "",
    "## Projects",
    ...projects.map(
      (p) => `- [${p.title}](${site.url}/projects/${p.slug}): ${p.summary} ${p.category}, ${p.location}, ${p.year}.`,
    ),
    "",
    "## Pages",
    ...site.nav.map((n) => `- [${n.label}](${site.url}${n.href})`),
    `- [Privacy](${site.url}/privacy)`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
