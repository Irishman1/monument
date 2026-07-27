import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries/ru";
import type { Locale } from "@/lib/i18n/config";
import settings from "@/data/settings.json";

export default function ConfiguratorHomeSection({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  return (
    <section className="relative overflow-hidden bg-[#0f0e0c] py-12 lg:py-16">
      <div className="bg-noise absolute inset-0" />
      <div className="container-page relative">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="eyebrow text-white/60">
              <Sparkles size={13} />
              3D онлайн
            </span>
            <h2 className="h-display text-balance mt-4 max-w-xl text-4xl text-white lg:text-5xl">
              {dict.home.configuratorTitle}
            </h2>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/70">{dict.home.configuratorText}</p>
          </div>
          <Link
            href={`/${locale}/configurator`}
            className="flex shrink-0 items-center gap-1.5 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white hover:text-black"
          >
            {dict.home.configuratorCta}
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="mt-8 overflow-hidden rounded-[28px] border border-white/10 bg-white shadow-[0_40px_100px_-30px_rgba(0,0,0,0.7)]">
          <div className="flex items-center gap-2 border-b border-black/5 bg-[#f4f2ee] px-5 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#e5534b]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#e8b23c]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#59b463]" />
            <span className="ml-3 truncate text-xs text-black/40">stonerip.com/configurator</span>
          </div>
          <iframe
            src={settings.configuratorUrl}
            title="Конструктор памятника"
            style={{ width: "100%", height: "620px", border: 0, display: "block" }}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
