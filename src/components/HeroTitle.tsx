"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

type Props = {
  /** Lines of the headline; each line animates in as a masked rise. */
  lines: string[];
  /** Optional script-font accent word shown after the lines. */
  accent?: string;
  /** Colour class for the accent; use text-gold-bright on dark backgrounds. */
  accentClassName?: string;
};

// The one signature moment: a headline that rises line by line out of a mask.
// Text is real, selectable and in the DOM for SEO and screen readers.
export default function HeroTitle({ lines, accent, accentClassName = "text-accent" }: Props) {
  const root = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-line > span", {
        yPercent: 115,
        duration: 1.3,
        ease: "power4.out",
        stagger: 0.14,
        delay: 0.25,
      });
      gsap.from(".hero-accent", {
        opacity: 0,
        y: 20,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.2 + lines.length * 0.14 + 0.4,
      });
    }, el);
    return () => ctx.revert();
  }, [lines.length]);

  return (
    <h1
      ref={root}
      className="font-serif text-[clamp(2.6rem,6.4vw,6.25rem)] leading-[0.98] tracking-tight"
    >
      {lines.map((line) => (
        <span key={line} className="hero-line block overflow-hidden pb-[0.08em]">
          <span className="block">{line}</span>
        </span>
      ))}
      {accent ? (
        <span className={`hero-accent mt-2 block font-script text-[0.62em] leading-none ${accentClassName}`}>
          {accent}
        </span>
      ) : null}
    </h1>
  );
}
