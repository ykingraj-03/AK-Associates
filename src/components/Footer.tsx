import Link from "next/link";
import { getSite } from "@/lib/content";

export default async function Footer() {
  const site = await getSite();
  return (
    <footer className="mt-32 bg-royal-deep text-paper">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-3 md:px-10">
        <div>
          <p className="font-serif text-2xl">{site.name}</p>
          <p className="mt-3 max-w-xs text-sm text-paper/70">{site.tagline}</p>
        </div>
        <div className="text-sm text-paper/80">
          <p className="eyebrow mb-4 text-gold-bright">Contact</p>
          <address className="not-italic leading-7">
            <a href={`mailto:${site.email}`} className="link-underline inline-block py-1">{site.email}</a>
            <br />
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="link-underline inline-block py-1">{site.phone}</a>
            <br />
            {site.address.street}, {site.address.city}, {site.address.region} {site.address.postalCode}
            {site.hours && (
              <>
                <br />
                {site.hours}
              </>
            )}
          </address>
          {(site.instagram || site.linkedin) && (
            <p className="mt-3 flex gap-5">
              {site.instagram && <a href={site.instagram} className="link-underline inline-block py-1" rel="noopener">Instagram</a>}
              {site.linkedin && <a href={site.linkedin} className="link-underline inline-block py-1" rel="noopener">LinkedIn</a>}
            </p>
          )}
        </div>
        <div className="text-sm">
          <p className="eyebrow mb-4 text-gold-bright">Explore</p>
          <ul className="space-y-1">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-underline inline-block py-1">{item.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/privacy" className="link-underline inline-block py-1">Privacy</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/15 py-6 text-center text-xs text-paper/60">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
