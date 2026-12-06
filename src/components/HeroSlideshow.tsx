"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import SafeImage from "@/components/SafeImage";

type Props = {
  /** Photo paths under /public. A missing file shows the placeholder block. */
  slides: string[];
  /** Time each photo stays on screen, in milliseconds. */
  interval?: number;
};

const FADE = 1.8; // seconds of crossfade between photos
const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(REDUCED).matches, () => false);
}

// Background slideshow for the landing section: photos crossfade while each
// one slowly zooms and pans. Decorative, so hidden from screen readers; the
// pause button meets WCAG 2.2.2 for motion longer than 5 seconds. The first
// photo is visible without JS, and reduced motion gets a still image.
export default function HeroSlideshow({ slides, interval = 6000 }: Props) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const previous = useRef(0);

  // Advance on a timer unless paused or reduced motion is on.
  useEffect(() => {
    if (paused || reduced || slides.length < 2) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % slides.length), interval);
    return () => window.clearInterval(id);
  }, [paused, reduced, slides.length, interval]);

  // Crossfade to the active photo and start its slow drift.
  useEffect(() => {
    const els = slideRefs.current;
    const from = previous.current;
    previous.current = active;
    const next = els[active];
    if (!next) return;
    const drift = next.firstElementChild;

    if (reduced) {
      els.forEach((el, i) => el && gsap.set(el, { opacity: i === active ? 1 : 0 }));
      if (drift) gsap.set(drift, { scale: 1, xPercent: 0 });
      return;
    }

    if (from !== active) {
      const old = els[from];
      if (old) gsap.to(old, { opacity: 0, duration: FADE, ease: "power1.inOut", overwrite: "auto" });
      gsap.fromTo(next, { opacity: 0 }, { opacity: 1, duration: FADE, ease: "power1.inOut", overwrite: "auto" });
    }
    if (drift) {
      // Alternate pan direction so consecutive photos do not drift the same way.
      const pan = active % 2 === 0 ? 3 : -3;
      gsap.fromTo(
        drift,
        { scale: 1.12, xPercent: pan },
        { scale: 1.02, xPercent: -pan, duration: interval / 1000 + FADE, ease: "none", overwrite: "auto" },
      );
    }
  }, [active, reduced, interval]);

  // Freeze or resume the drift together with the timer.
  useEffect(() => {
    const drift = slideRefs.current[active]?.firstElementChild;
    if (!drift) return;
    gsap.getTweensOf(drift).forEach((t) => (paused ? t.pause() : t.resume()));
  }, [paused, active]);

  return (
    <>
      <div className="absolute inset-0 -z-10 overflow-hidden bg-royal-deep" aria-hidden="true">
        {slides.map((src, i) => (
          <div
            key={src}
            ref={(el) => {
              slideRefs.current[i] = el;
            }}
            className="absolute inset-0"
            style={{ opacity: i === 0 ? 1 : 0 }}
          >
            <div className="absolute inset-0 will-change-transform">
              <SafeImage
                src={src}
                alt=""
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover"
              />
            </div>
          </div>
        ))}
        {/* Navy tint so light text stays readable over any photo */}
        <div className="absolute inset-0 bg-gradient-to-r from-royal-deep/90 via-royal-deep/65 to-royal-deep/30" />
      </div>

      {slides.length > 1 ? (
        <div className="absolute bottom-24 left-6 flex md:bottom-8 items-center gap-4 md:left-10">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            aria-label={paused ? "Play background slideshow" : "Pause background slideshow"}
            className="py-3 text-xs uppercase tracking-[0.22em] text-paper/80 transition-colors hover:text-gold-bright"
          >
            {paused ? "Play" : "Pause"}
          </button>
          <ol className="flex items-center gap-2">
            {slides.map((src, i) => (
              <li key={src}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Show background photo ${i + 1} of ${slides.length}`}
                  aria-current={i === active ? "true" : undefined}
                  className="block py-3"
                >
                  <span
                    className={`block h-px transition-all duration-500 ${
                      i === active ? "w-10 bg-gold-bright" : "w-5 bg-paper/50"
                    }`}
                  />
                </button>
              </li>
            ))}
          </ol>
        </div>
      ) : null}
    </>
  );
}
