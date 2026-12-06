import type { Metadata } from "next";
import { site } from "@/data/site";

type PageMeta = {
  /** Page title without the site name; omit for the home page. */
  title?: string;
  description: string;
  /** Path from the site root, e.g. "/projects". Used for canonical and og:url. */
  path: string;
  /** Share image. Omit to use the site-wide generated image (app/opengraph-image.tsx). */
  image?: { url: string; alt: string };
};

// One place to build page metadata. Next merges metadata shallowly, so a page
// that sets no openGraph inherits the layout's title and URL; building every
// page's openGraph and twitter here keeps share previews correct per page.
export function pageMetadata({ title, description, path, image }: PageMeta): Metadata {
  const fullTitle = title ? `${title} | ${site.name}` : site.defaultTitle;
  // A page that sets openGraph loses the inherited file-based image, so name it explicitly.
  const images = image
    ? [{ url: image.url, alt: image.alt }]
    : [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}, architects in Lucknow` }];
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_IN",
      title: fullTitle,
      description,
      url: path,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images,
    },
  };
}
