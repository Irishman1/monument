"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries/ru";
import type { Locale } from "@/lib/i18n/config";
import LocaleSwitcher from "./LocaleSwitcher";
import CartButton from "./CartButton";

export default function Header({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/catalog`, label: dict.nav.catalog },
    { href: `/${locale}/configurator`, label: dict.nav.configurator },
    { href: `/${locale}/how-we-work`, label: dict.nav.howWeWork },
    { href: `/${locale}/faq`, label: dict.nav.faq },
    { href: `/${locale}/contacts`, label: dict.nav.contacts },
  ];

  return (
    <header
      className={`sticky top-0 z-50 border-b border-white/8 bg-[#0f0e0c] transition-all duration-300 ${
        scrolled ? "shadow-[0_8px_32px_-8px_rgba(0,0,0,0.6)]" : ""
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between lg:h-[72px]">
        <Link href={`/${locale}`} className="font-heading text-xl font-bold tracking-tight text-white lg:text-2xl">
          STONE<span className="text-[#c9a227]">RIP</span>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex">
          {links.map((l) => {
            const active = pathname === l.href || (l.href !== `/${locale}` && pathname.startsWith(l.href));
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`group relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                  active ? "text-white" : "text-white/55 hover:text-white/90"
                }`}
              >
                {l.label}
                <span
                  className={`absolute inset-x-3 -bottom-px h-[1.5px] origin-left rounded-full bg-[#c9a227] transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 lg:gap-3">
          <div className="hidden lg:flex lg:items-center lg:gap-3">
            <LocaleSwitcher locale={locale} />
          </div>
          <CartButton locale={locale} />
          <button
            className="inline-flex items-center justify-center rounded-full border border-white/15 p-2.5 text-white/70 transition hover:border-white/30 hover:text-white lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="animate-fade-up border-t border-white/8 bg-[#0f0e0c] px-5 py-5 lg:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-white/70 transition hover:bg-white/5 hover:text-white"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <div className="flex items-center gap-3 border-t border-white/8 pt-4 mt-2">
              <LocaleSwitcher locale={locale} />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
