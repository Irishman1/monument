"use client";

import { useEffect, useState } from "react";
import { Palette } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries/ru";

export default function ThemeToggle({ dict }: { dict: Dictionary["theme"] }) {
  const [theme, setTheme] = useState<"onyx" | "terra">("onyx");

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme") as "onyx" | "terra" | null;
    if (current) setTheme(current);
  }, []);

  function toggle() {
    const next = theme === "onyx" ? "terra" : "onyx";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("stonerip-theme", next);
  }

  return (
    <button
      onClick={toggle}
      title={dict.toggle}
      aria-label={dict.toggle}
      className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-2 text-xs font-medium text-[var(--fg)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
    >
      <Palette size={14} />
      <span className="hidden sm:inline">{theme === "onyx" ? dict.onyx : dict.terra}</span>
    </button>
  );
}
