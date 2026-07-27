"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n/config";

export default function LocaleSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const rest = pathname.split("/").slice(2).join("/");

  const other: Locale = locale === "ru" ? "ua" : "ru";
  const href = `/${other}${rest ? `/${rest}` : ""}`;

  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-2 text-xs font-semibold tracking-wide text-white/60 transition hover:border-white hover:text-white"
    >
      {locale === "ru" ? "UA" : "RU"}
    </Link>
  );
}
