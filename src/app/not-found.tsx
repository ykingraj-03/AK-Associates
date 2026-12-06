import Link from "next/link";

import SafeImage from "@/components/SafeImage";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <p className="font-script text-5xl text-accent">Lost your way?</p>
      <h1 className="mt-4 font-serif text-5xl">Page not found</h1>
      <Link href="/" className="link-underline mt-10 inline-block pb-1 text-sm">Back to home</Link>
      <div className="relative overflow-hidden mt-10 aspect-[3/1]">
        <SafeImage src="/images/hero-1.jpg" alt="" fill sizes="(min-width: 768px) 720px, 100vw" className="object-cover" />
      </div>
    </div>
  );
}
