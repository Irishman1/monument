import Link from "next/link";
import { Phone, Mail, MapPin, Send, ArrowUpRight } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries/ru";
import type { Locale } from "@/lib/i18n/config";
import { categories } from "@/lib/categories";
import settings from "@/data/settings.json";

export default function Footer({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const address = locale === "ru" ? settings.addressRu : settings.addressUa;

  return (
    <footer className="relative border-t border-white/8 bg-[#0f0e0c] text-white/70">
      <div className="container-page grid gap-12 py-16 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr] lg:py-20">
        <div>
          <Link href={`/${locale}`} className="font-heading text-2xl font-bold tracking-tight text-white">
            STONE<span className="text-[#c9a227]">RIP</span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed">{dict.footer.about}</p>
          <Link
            href={`/${locale}/contacts`}
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white transition hover:text-[#c9a227]"
          >
            {dict.home.ctaBandButton}
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <div>
          <h4 className="mb-5 text-xs font-semibold uppercase tracking-widest text-white/40">{dict.footer.catalogTitle}</h4>
          <ul className="space-y-3 text-sm">
            {categories.slice(0, 6).map((c) => (
              <li key={c.id}>
                <Link href={`/${locale}/catalog/${c.slug[locale]}`} className="transition hover:text-white">
                  {c.name[locale]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-5 text-xs font-semibold uppercase tracking-widest text-white/40">{dict.footer.companyTitle}</h4>
          <ul className="space-y-3 text-sm">
            <li>
              <Link href={`/${locale}/how-we-work`} className="transition hover:text-white">
                {dict.nav.howWeWork}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/configurator`} className="transition hover:text-white">
                {dict.nav.configurator}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/faq`} className="transition hover:text-white">
                {dict.nav.faq}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-5 text-xs font-semibold uppercase tracking-widest text-white/40">{dict.footer.contactsTitle}</h4>
          <ul className="space-y-3.5 text-sm">
            <li className="flex items-center gap-2.5">
              <Phone size={15} className="shrink-0 text-[#c9a227]" />
              <a href={`tel:${settings.phoneHref}`} className="transition hover:text-white">
                {settings.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={15} className="shrink-0 text-[#c9a227]" />
              <a href={`mailto:${settings.email}`} className="transition hover:text-white">
                {settings.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin size={15} className="mt-0.5 shrink-0 text-[#c9a227]" />
              <span>{address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Send size={15} className="shrink-0 text-[#c9a227]" />
              <a href={settings.telegram} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
                Telegram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5">
        <div className="container-page flex flex-col items-center justify-between gap-2 text-xs text-white/40 sm:flex-row">
          <span>© {new Date().getFullYear()} STONERIP. {dict.footer.rights}</span>
          <span>{settings.addressUa}</span>
        </div>
      </div>
    </footer>
  );
}
