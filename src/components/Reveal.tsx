"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Props = {
  children: ReactNode;
  /** "up": fade and rise. "mask": clip-path wipe, for images. */
  variant?: "up" | "mask";
  delay?: number;
  className?: string;
};

// Scroll-triggered reveal. Content is visible by default (no-JS and
// reduced-motion safe); the animation only hides it once JS is running.
export default function Reveal({ children, variant = "up", delay = 0, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const from =
        variant === "mask"
          ? { clipPath: "inset(0 0 100% 0)", scale: 1.06 }
          : { y: 32, opacity: 0 };
      const to =
        variant === "mask"
          ? { clipPath: "inset(0 0 0% 0)", scale: 1 }
          : { y: 0, opacity: 1 };
      gsap.fromTo(el, from, {
        ...to,
        duration: 1.1,
        delay,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    }, el);

    return () => ctx.revert();
  }, [variant, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
