import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/data/site";
import SafeImage from "@/components/SafeImage";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Contact AK & Associates, architects in Lucknow, to discuss your home, office or institutional project.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 pb-12 pt-16 md:px-10 md:pt-24">
      <p className="eyebrow mb-6">Contact</p>
      <h1 className="mb-16 font-serif text-5xl leading-tight md:text-7xl">Let us talk about your project</h1>
      <div className="grid gap-16 md:grid-cols-2">
        <address className="space-y-8 not-italic">
          <div>
            <p className="eyebrow mb-2">Email</p>
            <a href={`mailto:${site.email}`} className="link-underline font-serif text-2xl">{site.email}</a>
          </div>
          <div>
            <p className="eyebrow mb-2">Phone</p>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="link-underline font-serif text-2xl">{site.phone}</a>
          </div>
          <div>
            <p className="eyebrow mb-2">Studio</p>
            <p className="font-serif text-2xl leading-snug">
              {site.address.street}, {site.address.city}
              <br />
              {site.address.region} {site.address.postalCode}
            </p>
          </div>
        </address>
        <div className="overflow-hidden border border-line">
          <div className="relative overflow-hidden aspect-[2/1]">
            <SafeImage src="/images/hero-3.jpg" alt="Warm timber screens beside a garden window" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="p-8">
            <p className="font-script text-4xl text-accent">Prefer to chat?</p>
            <p className="mt-3 leading-7 text-ink-soft">
              Use the <strong className="font-medium text-ink">Start an enquiry</strong> button at the bottom right. Answer a
              few quick questions and leave a phone number or email. The studio receives it straight away.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
