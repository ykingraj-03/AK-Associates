import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, Pinyon_Script } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import ChatWidget from "@/components/ChatWidget";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { getSite } from "@/lib/content";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});
const body = Inter({ variable: "--font-body", subsets: ["latin"] });
const script = Pinyon_Script({ variable: "--font-script", subsets: ["latin"], weight: "400" });

// Home page values; each page overrides them through pageMetadata() in src/lib/seo.ts.
const homeMeta = pageMetadata({ description: site.description, path: "/" });

export const metadata: Metadata = {
  ...homeMeta,
  metadataBase: new URL(site.url),
  title: { default: site.defaultTitle, template: `%s | ${site.name}` },
  // Never index anything except the live production site (staging and client previews).
  robots: process.env.NEXT_PUBLIC_ENV === "production" ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#f5f2ec" };

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // Firm details as edited in the CMS (falls back to src/data/site.ts).
  const firm = await getSite();
  const sameAs = [firm.instagram, firm.linkedin].filter((u): u is string => Boolean(u));
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable} ${script.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
          Skip to content
        </a>
        <SmoothScroll />
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <ChatWidget />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: site.name,
            url: site.url,
            inLanguage: "en-IN",
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "ArchitecturalFirm",
            "@id": `${site.url}/#firm`,
            name: site.name,
            description: site.description,
            url: site.url,
            image: `${site.url}/opengraph-image`,
            email: firm.email,
            telephone: firm.phone,
            ...(firm.founded ? { foundingDate: firm.founded } : {}),
            ...(firm.mapsUrl ? { hasMap: firm.mapsUrl } : {}),
            ...(sameAs.length ? { sameAs } : {}),
            areaServed: site.areaServed.map((name) => ({ "@type": "Place", name })),
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Services",
              itemListElement: firm.services.map((s) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: s.title, description: s.body },
              })),
            },
            address: {
              "@type": "PostalAddress",
              streetAddress: firm.address.street,
              addressLocality: firm.address.city,
              addressRegion: firm.address.region,
              postalCode: firm.address.postalCode,
              addressCountry: firm.address.country,
            },
          }}
        />
      </body>
    </html>
  );
}
