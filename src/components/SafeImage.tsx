"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

type Props = Omit<ImageProps, "alt"> & { alt: string };

// next/image that falls back to the placeholder block if the file is missing.
// Lets pages reference the final photo paths before the photos exist: drop the
// file into /public/images and it appears, with no code change.
export default function SafeImage(props: Props) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  // An error can fire before hydration; catch images that already failed.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) {
    return <div className="ph absolute inset-0" role="img" aria-label={`${props.alt} (photo to be added)`} />;
  }
  // eslint-disable-next-line jsx-a11y/alt-text -- alt is required by Props
  return <Image {...props} ref={ref} onError={() => setFailed(true)} />;
}
