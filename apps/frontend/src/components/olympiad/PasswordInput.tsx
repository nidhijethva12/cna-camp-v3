"use client";

import { useState, type ComponentProps } from "react";
import { Eye, EyeSlash } from "@/components/ui/icons";

/** A password box with an eye button that shows what was typed, and hides it again. */
export function PasswordInput(props: Omit<ComponentProps<"input">, "type" | "className">) {
  const [shown, setShown] = useState(false);
  return (
    <span className="relative block">
      <input {...props} type={shown ? "text" : "password"} className="field pr-12" />
      <button
        type="button"
        onClick={() => setShown((s) => !s)}
        aria-label={shown ? "Hide password" : "Show password"}
        aria-pressed={shown}
        className="absolute inset-y-0 right-0 grid w-12 place-items-center text-[20px] text-muted hover:text-dark"
      >
        {shown ? <EyeSlash /> : <Eye />}
      </button>
    </span>
  );
}
