import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getSite } from "@/lib/content";
import SafeImage from "@/components/SafeImage";

export const metadata: Metadata = pageMetadata({
  title: "Privacy",
  description: "How AK & Associates handles personal information submitted through this website.",
  path: "/privacy",
});

// DRAFT. Must be reviewed by the client (and a lawyer if required) before launch.
// India's Digital Personal Data Protection Act applies to enquiry data.
export default async function PrivacyPage() {
  const site = await getSite();
  return (
    <div className="mx-auto max-w-3xl px-6 pb-12 pt-16 md:pt-24">
      <h1 className="font-serif text-5xl">Privacy</h1>
      <div className="mt-10 space-y-5 leading-8 text-ink-soft">
        <p>
          DRAFT: to be reviewed before launch. When you send an enquiry through this website we collect the details you
          enter: your name, phone number and/or email, project type, location, budget range and any message.
        </p>
        <p>
          We use this only to respond to your enquiry and to discuss your project. We do not sell your information. It is
          sent by email to {site.name} and kept only as long as needed for that purpose.
        </p>
        <p>
          You can ask us to access, correct or delete your information at any time by writing to{" "}
          <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </div>
      <div className="relative overflow-hidden mt-10 h-24">
        <SafeImage src="/images/hero-2.jpg" alt="" fill sizes="(min-width: 768px) 720px, 100vw" className="object-cover" />
      </div>
    </div>
  );
}
