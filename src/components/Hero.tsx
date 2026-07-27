import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Layers, ChevronDown } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries/ru";
import type { Locale } from "@/lib/i18n/config";
import { img } from "@/lib/images";

export default function Hero({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  return (
    <section className="relative isolate overflow-hidden bg-[#0b0a09]" style={{ minHeight: "74svh" }}>
      {/* Right side monument image */}
      <div className="absolute inset-y-0 right-0 w-full lg:w-[54%]">
        <Image
          src={img("px-hero-3", 1600, 1200, 85)}
          alt=""
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 54vw"
          className="object-cover object-center"
        />
        {/* Left fade — blends image into dark left panel */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0a09] via-[#0b0a09]/70 to-transparent lg:via-[#0b0a09]/20" />
        {/* Bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0a09]/60 via-transparent to-transparent" />
      </div>

      {/* Left dark panel */}
      <div className="absolute inset-y-0 left-0 hidden w-[50%] bg-gradient-to-r from-[#0b0a09] to-transparent lg:block" />

      {/* Noise texture */}
      <div className="bg-noise absolute inset-0 opacity-40" />

      {/* Content */}
      <div className="container-page relative flex min-h-[74svh] flex-col justify-center py-16 lg:py-20">
        <div className="max-w-xl">
          <span className="eyebrow animate-fade-up text-white/60">{dict.hero.eyebrow}</span>

          <h1
            className="h-display text-balance mt-2 text-[13vw] text-white sm:text-[9vw] lg:text-[5.8vw] xl:text-[84px]"
          >
            <span className="animate-fade-up block" style={{ animationDelay: "0.05s" }}>
              {dict.hero.title}
            </span>
          </h1>

          <p
            className="animate-fade-up mt-2 max-w-md text-[16px] leading-relaxed text-white/65 lg:text-[17px]"
            style={{ animationDelay: "0.2s" }}
          >
            {dict.hero.subtitle}
          </p>

          <div className="animate-fade-up mt-5 flex flex-wrap gap-3" style={{ animationDelay: "0.3s" }}>
            <Link href={`/${locale}/catalog`} className="btn bg-white text-black hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-15px_rgba(255,255,255,0.35)]">
              {dict.hero.ctaPrimary}
              <ArrowRight size={17} />
            </Link>
            <Link href={`/${locale}/configurator`} className="btn btn-ghost-light">
              <Layers size={16} />
              {dict.hero.ctaSecondary}
            </Link>
          </div>

          {/* Stats */}
          <div
            className="animate-fade-up mt-10 flex items-center gap-0"
            style={{ animationDelay: "0.42s" }}
          >
            {[
              ["500+", dict.hero.statProjects],
              ["12", dict.hero.statYears],
              ["15", dict.hero.statGuarantee],
            ].map(([num, label], i) => (
              <div key={label as string} className="flex items-center">
                <div className="px-5 first:pl-0">
                  <div className="h-display text-[2rem] font-bold text-white lg:text-[2.6rem] leading-none">{num}</div>
                  <div className="mt-1.5 max-w-[10rem] text-[10px] uppercase tracking-widest text-white/35 font-medium">{label}</div>
                </div>
                {i < 2 && <div className="h-9 w-px bg-white/12 shrink-0" />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="animate-float absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-white/40 lg:flex">
        <ChevronDown size={20} />
      </div>
    </section>
  );
}
