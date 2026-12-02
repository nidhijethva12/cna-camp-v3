"use client";

import { useEffect, useState } from "react";

const EVERY_MS = 3200;

/**
 * "How it works" as a timeline that plays by itself: each step lights up in turn and the line fills
 * behind it. Pointing at, tapping or tabbing to a step picks it and stops the play.
 */
export function ExpeditionSteps({ steps }: { steps: { title: string; text: string }[] }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive((a) => (a + 1) % steps.length);
    }, EVERY_MS);
    return () => window.clearInterval(timer);
  }, [playing, steps.length]);

  const pick = (i: number) => {
    setPlaying(false);
    setActive(i);
  };

  return (
    <ol className="relative mt-8" onMouseLeave={() => setPlaying(true)}>
      <span className="absolute top-6 bottom-6 left-6 w-0.5 -translate-x-1/2 bg-line" aria-hidden="true" />
      <span
        className="absolute top-6 left-6 w-0.5 -translate-x-1/2 bg-primary transition-[height] duration-700 ease-out"
        style={{ height: `calc((100% - 48px) * ${steps.length > 1 ? active / (steps.length - 1) : 0})` }}
        aria-hidden="true"
      />
      {steps.map((step, i) => {
        const on = i === active;
        const done = i < active;
        return (
          <li key={step.title} className="relative pb-4 last:pb-0">
            <button
              type="button"
              onMouseEnter={() => pick(i)}
              onFocus={() => pick(i)}
              onClick={() => pick(i)}
              aria-current={on ? "step" : undefined}
              className={`flex w-full items-start gap-5 rounded-card p-0 text-left transition duration-300 ${on ? "translate-x-1" : ""}`}
            >
              <span
                className={`relative grid h-12 w-12 shrink-0 place-items-center rounded-full font-display text-[19px] font-extrabold transition duration-300 ${
                  on
                    ? "scale-110 bg-primary text-light shadow-float"
                    : done
                      ? "bg-dark text-light"
                      : "border-2 border-line bg-light text-muted"
                }`}
              >
                {i + 1}
              </span>
              <span
                className={`flex-1 rounded-card border px-5 py-4 transition duration-300 ${
                  on ? "border-primary bg-primary-soft shadow-card" : "border-transparent"
                }`}
              >
                <b className="block font-display text-[19px]">{step.title}</b>
                <span className={`mt-0.5 block text-[16px] transition-colors duration-300 ${on ? "text-dark" : "text-muted"}`}>
                  {step.text}
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
