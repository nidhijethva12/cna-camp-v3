"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Days, hours, minutes and seconds to a moment. `onZero` runs once when it arrives. `tone` picks the
 * tiles for a light panel or for a dark band.
 */
export function Countdown({
  to,
  label,
  onZero,
  tone = "light",
}: {
  to: string;
  label: string;
  onZero?: () => void;
  tone?: "light" | "dark";
}) {
  const target = Date.parse(to);
  const [left, setLeft] = useState<number | null>(null);
  const fired = useRef(false);

  useEffect(() => {
    const tick = () => {
      const ms = target - Date.now();
      setLeft(Math.max(0, ms));
      if (ms <= 0 && !fired.current) {
        fired.current = true;
        onZero?.();
      }
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `onZero` is a fresh function on every render
  }, [target]);

  if (left === null || left === 0) return null;
  const total = Math.floor(left / 1000);
  const parts: [number, string][] = [
    [Math.floor(total / 86400), "days"],
    [Math.floor((total % 86400) / 3600), "hours"],
    [Math.floor((total % 3600) / 60), "min"],
    [total % 60, "sec"],
  ];
  return (
    <div className="grid grid-cols-4 gap-2 text-center" role="timer" aria-label={label}>
      {parts.map(([n, unit]) => (
        <div key={unit} className={`rounded-card px-2 py-3 ${tone === "dark" ? "bg-light/10 ring-1 ring-light/15" : "bg-soft"}`}>
          <p className="font-display text-[26px] font-extrabold tabular-nums">{String(n).padStart(2, "0")}</p>
          <p className={`text-[12.5px] ${tone === "dark" ? "text-light/70" : "text-muted"}`}>{unit}</p>
        </div>
      ))}
    </div>
  );
}
