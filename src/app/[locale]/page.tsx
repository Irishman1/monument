import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star, Sparkles, ShieldCheck, Truck, Factory } from "lucide-react";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { categories } from "@/lib/categories";
import { getFeaturedProducts } from "@/lib/products";
import { img } from "@/lib/images";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import BentoCategoryGrid from "@/components/BentoCategoryGrid";
import ConfiguratorHomeSection from "@/components/ConfiguratorHomeSection";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import MarqueeStrip from "@/components/MarqueeStrip";
import MaterialsSection from "@/components/MaterialsSection";
import reviews from "@/data/reviews.json";

const icons = [Factory, Sparkles, ShieldCheck, Truck];

const marqueeItems: Record<Locale, string[]> = {
  ru: ["Собственное производство", "Гарантия до 15 лет", "3D‑визуализация бесплатно", "Доставка по всей Украине", "Установка под ключ"],
  ua: ["Власне виробництво", "Гарантія до 15 років", "3D‑візуалізація безкоштовно", "Доставка по всій Україні", "Встановлення під ключ"],
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.meta.tagline,
    alternates: { canonical: `/${locale}` },
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  const featured = getFeaturedProducts(8);

  return (
    <>
      <Hero dict={dict} locale={locale} />

      <MarqueeStrip items={marqueeItems[locale]} />

      <section className="container-page py-12 lg:py-16">
        <Reveal>
          <SectionHeading eyebrow={dict.meta.tagline} title={dict.home.categoriesTitle} subtitle={dict.home.categoriesSubtitle} />
        </Reveal>
        <Reveal delay={0.1} className="mt-8">
          <BentoCategoryGrid categories={categories} locale={locale} />
        </Reveal>
      </section>

      <ConfiguratorHomeSection dict={dict} locale={locale} />

      <section className="relative overflow-hidden bg-[#0f0e0c] py-14 lg:py-20">
        <div className="bg-noise absolute inset-0 opacity-50" />
        <div className="container-page relative">
          <Reveal className="flex flex-col items-start gap-2 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="h-display text-balance max-w-sm text-3xl text-white lg:text-4xl">{dict.home.whyTitle}</h2>
            <div className="h-px flex-1 bg-white/10 mx-8 hidden lg:block" />
            <p className="max-w-xs text-sm leading-relaxed text-white/40">{dict.home.whyItems[0]?.text}</p>
          </Reveal>

          <div className="mt-10 grid gap-px bg-white/8 overflow-hidden rounded-2xl sm:grid-cols-2 lg:grid-cols-4">
            {dict.home.whyItems.map((item, i) => {
              const Icon = icons[i % icons.length];
              return (
                <Reveal
                  key={item.title}
                  delay={i * 0.07}
                  className="group relative bg-[#131210] p-7 transition-colors duration-300 hover:bg-[#1a1814]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-white/20">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/30 transition-colors group-hover:border-[#c9a227]/40 group-hover:text-[#c9a227]">
                      <Icon size={15} />
                    </div>
                  </div>
                  <h3 className="mt-6 font-heading text-base font-semibold text-white/90">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/40">{item.text}</p>
                  <div className="mt-5 h-px w-8 bg-[#c9a227]/0 transition-all duration-500 group-hover:w-full group-hover:bg-[#c9a227]/30" />
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--border)] bg-[var(--surface-muted)] py-12 lg:py-16">
        <div className="container-page">
          <Reveal className="flex flex-col items-end justify-between gap-6 sm:flex-row">
            <SectionHeading eyebrow={dict.nav.catalog} title={dict.home.popularTitle} />
            <Link
              href={`/${locale}/catalog`}
              className="flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline"
            >
              {dict.common.viewAll}
              <ArrowRight size={15} />
            </Link>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} locale={locale} fromLabel={dict.common.from} />
            ))}
          </Reveal>
        </div>
      </section>

      <MaterialsSection dict={dict} locale={locale} />

      <section className="container-page py-12 lg:py-16">
        <Reveal>
          <SectionHeading title={dict.home.reviewsTitle} align="center" />
        </Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal
              key={r.id}
              delay={i * 0.1}
              className={`card flex flex-col p-7 ${i === 1 ? "lg:-translate-y-4 lg:shadow-[var(--shadow-lg)]" : ""}`}
            >
              <div className="flex gap-1 text-[var(--accent)]">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star key={j} size={15} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <p className="font-heading mt-5 flex-1 text-[17px] leading-relaxed">&ldquo;{r.text[locale]}&rdquo;</p>
              <p className="mt-6 text-sm font-semibold text-[var(--fg-muted)]">{r.author}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image src={img("marble-angel-4", 2000, 1100, 80)} alt="" fill className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-black/72" />
        </div>
        <Reveal className="container-page relative flex flex-col items-center gap-6 py-16 text-center lg:py-20">
          <h2 className="h-display text-balance max-w-2xl text-4xl text-white lg:text-5xl">{dict.home.ctaBandTitle}</h2>
          <p className="max-w-lg text-[15px] leading-relaxed text-white/75">{dict.home.ctaBandText}</p>
          <Link href={`/${locale}/contacts`} className="btn mt-2 bg-white text-black hover:-translate-y-0.5">
            {dict.home.ctaBandButton}
            <ArrowRight size={16} />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
