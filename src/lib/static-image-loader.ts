// Image loader for the GitHub Pages demo build only (see next.config.ts).
// A static host has no image optimiser, and next/image does not add basePath to
// src, so this serves the original file under the base path. The width query is
// ignored by the host; it only keeps each srcset entry distinct.
export default function staticImageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (!src.startsWith("/")) return src;
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}?w=${width}`;
}
