"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useRef, useState, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries/ru";

export default function CatalogSortBar({ dict, count }: { dict: Dictionary; count: number }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const sort = searchParams.get("sort") ?? "";

  const options = [
    { value: "", label: dict.catalog.sortPopular },
    { value: "price-asc", label: dict.catalog.sortPriceAsc },
    { value: "price-desc", label: dict.catalog.sortPriceDesc },
    { value: "new", label: dict.catalog.sortNew },
  ];
  const current = options.find((o) => o.value === sort) ?? options[0];

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  function select(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set("sort", value);
    else params.delete("sort");
    router.push(`${pathname}${params.toString() ? `?${params.toString()}` : ""}`, { scroll: false });
    setOpen(false);
  }

  return (
    <div className="mb-6 flex items-center justify-between">
      <p className="text-sm text-[var(--fg-muted)]">
        {dict.catalog.found}: <span className="font-semibold text-[var(--fg)]">{count}</span>
      </p>

      <div ref={ref} className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-sm font-medium transition hover:border-[var(--fg-muted)]"
        >
          <span className="text-[var(--fg-muted)]">{dict.catalog.sortLabel}:</span>
          {current.label}
          <ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} />
        </button>

        {open && (
          <div className="absolute right-0 top-full z-20 mt-2 min-w-[200px] rounded-xl border border-[var(--border)] bg-[var(--bg)] p-1.5 shadow-[var(--shadow-lg)]">
            {options.map((opt) => (
              <button
                key={opt.value}
                onClick={() => select(opt.value)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition ${
                  sort === opt.value ? "font-semibold text-[var(--fg)]" : "text-[var(--fg-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--fg)]"
                }`}
              >
                {opt.label}
                {sort === opt.value && <Check size={13} className="text-[var(--accent)]" />}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
