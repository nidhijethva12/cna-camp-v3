"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const EVERY_MS = 5000;

/**
 * The hero's background: photos that cross-fade one after another, each with a slow zoom. It stops
 * for people who ask for less motion, while the tab is hidden, and while a dot has keyboard focus.
 */
export function HeroSlides({ slides }: { slides: { src: string; alt: string }[] }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setCurrent((c) => (c + 1) % slides.length);
    }, EVERY_MS);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  return (
    <>
      <div className="absolute inset-0 -z-20 overflow-hidden" aria-hidden="true">
        {slides.map((slide, i) => (
          <div key={slide.src} className={`exp-slide absolute inset-0 ${i === current ? "is-on" : ""}`}>
            {/* Only the first photo is needed for the first paint; the rest load as their turn comes. */}
            {(i === 0 || i <= current + 1) && (
              <Image src={slide.src} alt="" fill preload={i === 0} sizes="100vw" className="object-cover" />
            )}
          </div>
        ))}
      </div>
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-dark/70 via-dark/55 to-dark/90" aria-hidden="true" />
      <div
        className="absolute inset-x-0 bottom-18 z-10 flex justify-center gap-2"
        role="group"
        aria-label="Photos"
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => setCurrent(i)}
            aria-label={`Photo ${i + 1} of ${slides.length}: ${slide.alt}`}
            aria-current={i === current}
            className={`h-2 rounded-full transition-all duration-500 ${i === current ? "w-8 bg-secondary" : "w-2 bg-light/55 hover:bg-light"}`}
          />
        ))}
      </div>
    </>
  );
}
