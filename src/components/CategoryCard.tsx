import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { CategoryDef } from "@/lib/categories";
import type { Locale } from "@/lib/i18n/config";

export default function CategoryCard({
  category,
  locale,
  icon,
  large = false,
  className = "",
}: {
  category: CategoryDef;
  locale: Locale;
  icon: string;
  large?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={`/${locale}/catalog/${category.slug[locale]}`}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-6 transition-all duration-300 hover:border-[var(--accent)]/30 hover:bg-[var(--bg)] hover:shadow-[var(--shadow-lg)] lg:p-7 ${className}`}
    >
      <div className="flex items-start justify-between">
        <div
          className={`relative flex items-center justify-center rounded-xl bg-[#161512] transition-transform duration-300 group-hover:scale-105 ${
            large ? "h-20 w-20" : "h-16 w-16"
          }`}
        >
          <Image
            src={icon}
            alt=""
            width={large ? 150 : 116}
            height={large ? 150 : 116}
            className="object-contain"
          />
        </div>
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--fg-muted)] opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 -translate-x-1">
          <ArrowUpRight size={14} />
        </span>
      </div>

      <h3 className={`h-display text-balance mt-auto pt-6 ${large ? "text-2xl lg:text-3xl" : "text-lg"}`}>
        {category.name[locale]}
      </h3>
      <p className={`mt-2 text-[var(--fg-muted)] ${large ? "max-w-sm text-sm leading-relaxed" : "text-xs leading-relaxed line-clamp-2"}`}>
        {category.description[locale]}
      </p>
    </Link>
  );
}
