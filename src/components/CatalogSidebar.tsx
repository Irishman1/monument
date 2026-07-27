"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { SlidersHorizontal, X, Check, ChevronDown } from "lucide-react";
import { useState } from "react";
import type { Dictionary } from "@/lib/i18n/dictionaries/ru";
import type { Locale } from "@/lib/i18n/config";
import type { CategoryDef } from "@/lib/categories";
import { priceRange } from "@/lib/products";

const MATERIALS = ["black-granite", "grey-granite", "red-granite", "white-marble", "combined"] as const;
const FORMS = ["vertical", "horizontal", "figured"] as const;

const MATERIAL_COLORS: Record<string, string> = {
  "black-granite": "#1a1a1a",
  "grey-granite": "#7a7a7a",
  "red-granite": "#8b3a3a",
  "white-marble": "#e8e4dc",
  "combined": "linear-gradient(135deg,#1a1a1a 50%,#7a7a7a 50%)",
};

function Swatch({ material }: { material: string }) {
  const bg = MATERIAL_COLORS[material] ?? "#999";
  return (
    <span
      className="inline-block h-3.5 w-3.5 shrink-0 rounded-full border border-black/10"
      style={bg.startsWith("linear") ? { background: bg } : { backgroundColor: bg }}
    />
  );
}

function Section({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-[var(--border)] pb-5 last:border-0 last:pb-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-1 text-left"
      >
        <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[var(--fg-muted)]">{title}</span>
        <ChevronDown
          size={14}
          className={`shrink-0 text-[var(--fg-muted)] transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && <div className="mt-3">{children}</div>}
    </div>
  );
}

function MultiCheck({
  options,
  selected,
  labels,
  swatches,
  onChange,
}: {
  options: readonly string[];
  selected: string[];
  labels: Record<string, string>;
  swatches?: boolean;
  onChange: (vals: string[]) => void;
}) {
  function toggle(val: string) {
    onChange(selected.includes(val) ? selected.filter((v) => v !== val) : [...selected, val]);
  }
  return (
    <div className="flex flex-col gap-1">
      {options.map((opt) => {
        const active = selected.includes(opt);
        return (
          <button
            key={opt}
            onClick={() => toggle(opt)}
            className={`group flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-sm transition-colors ${
              active ? "text-[var(--fg)]" : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
            }`}
          >
            <span
              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                active
                  ? "border-[var(--accent)] bg-[var(--accent)]"
                  : "border-[var(--border)] group-hover:border-[var(--fg-muted)]"
              }`}
            >
              {active && <Check size={10} className="text-[var(--accent-fg)]" strokeWidth={3} />}
            </span>
            {swatches && <Swatch material={opt} />}
            <span className="flex-1 leading-snug">{labels[opt]}</span>
          </button>
        );
      })}
    </div>
  );
}

export default function CatalogSidebar({
  dict,
  locale,
  categories,
  activeCategoryId,
}: {
  dict: Dictionary;
  locale: Locale;
  categories: CategoryDef[];
  activeCategoryId?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);

  const selectedMaterials = (searchParams.get("material") ?? "").split(",").filter(Boolean);
  const selectedForms = (searchParams.get("form") ?? "").split(",").filter(Boolean);
  const sort = searchParams.get("sort") ?? "";

  const catParam = searchParams.get("cat");
  const selectedCategories = catParam
    ? catParam.split(",").filter(Boolean)
    : activeCategoryId
      ? [activeCategoryId]
      : [];

  const rawMin = searchParams.get("priceMin");
  const rawMax = searchParams.get("priceMax");
  const [localMin, setLocalMin] = useState(rawMin ?? "");
  const [localMax, setLocalMax] = useState(rawMax ?? "");

  function update(patches: Record<string, string>) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [k, v] of Object.entries(patches)) {
      if (v) params.set(k, v);
      else params.delete(k);
    }
    router.push(`${pathname}${params.toString() ? `?${params.toString()}` : ""}`, { scroll: false });
  }

  function setMulti(key: string, vals: string[]) {
    update({ [key]: vals.join(",") });
  }

  function updateCategories(vals: string[]) {
    const params = new URLSearchParams(searchParams.toString());
    if (vals.length) params.set("cat", vals.join(","));
    else params.delete("cat");
    router.push(`/${locale}/catalog${params.toString() ? `?${params.toString()}` : ""}`, { scroll: false });
  }

  function applyPrice() {
    update({ priceMin: localMin, priceMax: localMax });
  }

  function reset() {
    setLocalMin("");
    setLocalMax("");
    router.push(pathname, { scroll: false });
  }

  const hasFilters = selectedMaterials.length > 0 || selectedForms.length > 0 || sort || rawMin || rawMax;

  const materialLabels = dict.materials as Record<string, string>;
  const formLabels = dict.forms as Record<string, string>;

  const content = (
    <div className="flex flex-col gap-5">
      {/* Category */}
      <Section title={dict.catalog.category}>
        <div className="flex flex-col gap-1">
          {selectedCategories.length > 0 && (
            <button
              onClick={() => updateCategories([])}
              className="mb-1 flex items-center gap-1.5 self-start text-xs font-medium text-[var(--fg-muted)] transition hover:text-[var(--fg)]"
            >
              <X size={11} />
              {dict.catalog.allCategories}
            </button>
          )}
          {categories.map((c) => {
            const active = selectedCategories.includes(c.id);
            return (
              <button
                key={c.id}
                onClick={() =>
                  updateCategories(active ? selectedCategories.filter((v) => v !== c.id) : [...selectedCategories, c.id])
                }
                className={`group flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-sm transition-colors ${
                  active ? "text-[var(--fg)]" : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                }`}
              >
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                    active
                      ? "border-[var(--accent)] bg-[var(--accent)]"
                      : "border-[var(--border)] group-hover:border-[var(--fg-muted)]"
                  }`}
                >
                  {active && <Check size={10} className="text-[var(--accent-fg)]" strokeWidth={3} />}
                </span>
                <span className="flex-1 leading-snug">{c.name[locale]}</span>
              </button>
            );
          })}
        </div>
      </Section>

      {/* Price range */}
      <Section title={locale === "ru" ? "Цена, грн" : "Ціна, грн"}>
        <div className="flex items-center gap-2">
          <div className="flex-1">
            <label className="mb-1 block text-[10px] text-[var(--fg-muted)]">{locale === "ru" ? "от" : "від"}</label>
            <input
              type="number"
              placeholder={String(priceRange.min)}
              value={localMin}
              onChange={(e) => setLocalMin(e.target.value)}
              onBlur={applyPrice}
              onKeyDown={(e) => e.key === "Enter" && applyPrice()}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--fg)] placeholder-[var(--fg-muted)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <div className="mt-5 h-px w-3 shrink-0 bg-[var(--border)]" />
          <div className="flex-1">
            <label className="mb-1 block text-[10px] text-[var(--fg-muted)]">{locale === "ru" ? "до" : "до"}</label>
            <input
              type="number"
              placeholder={String(priceRange.max)}
              value={localMax}
              onChange={(e) => setLocalMax(e.target.value)}
              onBlur={applyPrice}
              onKeyDown={(e) => e.key === "Enter" && applyPrice()}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--fg)] placeholder-[var(--fg-muted)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
        </div>
        {(localMin || localMax) && (rawMin !== localMin || rawMax !== localMax) && (
          <button
            onClick={applyPrice}
            className="mt-2 w-full rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-fg)] transition hover:opacity-90"
          >
            {locale === "ru" ? "Применить" : "Застосувати"}
          </button>
        )}
      </Section>

      {/* Material */}
      <Section title={dict.catalog.material}>
        <MultiCheck
          options={MATERIALS}
          selected={selectedMaterials}
          labels={materialLabels}
          swatches
          onChange={(vals) => setMulti("material", vals)}
        />
      </Section>

      {/* Form */}
      <Section title={dict.catalog.form}>
        <MultiCheck
          options={FORMS}
          selected={selectedForms}
          labels={formLabels}
          onChange={(vals) => setMulti("form", vals)}
        />
      </Section>

      {hasFilters && (
        <button
          onClick={reset}
          className="flex items-center gap-1.5 text-sm text-[var(--fg-muted)] transition hover:text-[var(--fg)]"
        >
          <X size={13} />
          {dict.catalog.reset}
        </button>
      )}
    </div>
  );

  return (
    <div className="shrink-0 lg:w-64">
      <button onClick={() => setOpen(!open)} className="btn btn-outline mb-6 w-full justify-center lg:hidden">
        <SlidersHorizontal size={15} />
        {dict.catalog.filters}
        {hasFilters && (
          <span className="ml-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--accent)] text-[10px] font-bold text-[var(--accent-fg)]">
            {selectedMaterials.length + selectedForms.length + (sort ? 1 : 0) + (rawMin || rawMax ? 1 : 0)}
          </span>
        )}
      </button>
      {open && <div className="card mb-6 p-5 lg:hidden">{content}</div>}

      <aside className="hidden lg:block">
        <div className="sticky top-28 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5">{content}</div>
      </aside>
    </div>
  );
}
