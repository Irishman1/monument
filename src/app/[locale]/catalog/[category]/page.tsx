import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { categories, getCategoryBySlug } from "@/lib/categories";
import { filterProducts, type CatalogFilters } from "@/lib/products";
import { img } from "@/lib/images";
import CatalogSidebar from "@/components/CatalogSidebar";
import ProductCard from "@/components/ProductCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import Reveal from "@/components/Reveal";
import { breadcrumbJsonLd, itemListJsonLd } from "@/lib/jsonld";

export function generateStaticParams() {
  return locales.flatMap((locale) => categories.map((c) => ({ locale, category: c.slug[locale] })));
}

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; category: string }>;
  searchParams: Promise<Record<string, string | undefined>>;
}): Promise<Metadata> {
  const { locale, category: slug } = await params;
  if (!isLocale(locale)) return {};
  const category = getCategoryBySlug(locale, slug);
  if (!category) return {};
  const sp = await searchParams;
  const hasExtraFilters = Boolean(sp.material || sp.form || sp.sort || sp.cat || sp.priceMin || sp.priceMax);
  const canonicalPath = `/${locale}/catalog/${category.slug[locale]}`;

  return {
    title: category.name[locale],
    description: category.description[locale],
    alternates: {
      canonical: canonicalPath,
      languages: {
        "ru-UA": `/ru/catalog/${category.slug.ru}`,
        "uk-UA": `/ua/catalog/${category.slug.ua}`,
      },
    },
    robots: hasExtraFilters ? { index: false, follow: true } : undefined,
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; category: string }>;
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const { locale: raw, category: slug } = await params;
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  const category = getCategoryBySlug(locale, slug);
  if (!category) notFound();

  const sp = await searchParams;
  const extraCategories = sp.cat ? sp.cat.split(",").filter(Boolean) : [];
  const filters: CatalogFilters = {
    categories: Array.from(new Set([category.id, ...extraCategories])) as CatalogFilters["categories"],
    materials: sp.material ? (sp.material.split(",").filter(Boolean) as CatalogFilters["materials"]) : undefined,
    forms: sp.form ? (sp.form.split(",").filter(Boolean) as CatalogFilters["forms"]) : undefined,
    priceMin: sp.priceMin ? Number(sp.priceMin) : undefined,
    priceMax: sp.priceMax ? Number(sp.priceMax) : undefined,
    sort: sp.sort as CatalogFilters["sort"],
  };
  const products = filterProducts(filters);

  const breadcrumbItems = [
    { name: dict.nav.home, url: `/${locale}` },
    { name: dict.nav.catalog, url: `/${locale}/catalog` },
    { name: category.name[locale], url: `/${locale}/catalog/${category.slug[locale]}` },
  ];

  const itemListLd = itemListJsonLd(
    products.map((p) => ({ id: p.id, name: p.name[locale], image: img(p.images[0]) })),
    locale,
  );

  return (
    <div className="container-page py-10 lg:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(breadcrumbItems)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} />

      <Breadcrumbs
        items={[
          { name: dict.nav.home, href: `/${locale}` },
          { name: dict.nav.catalog, href: `/${locale}/catalog` },
          { name: category.name[locale] },
        ]}
      />
      <h1 className="h-display text-4xl lg:text-5xl">{category.name[locale]}</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[var(--fg-muted)]">{category.description[locale]}</p>

      <div className="mt-10 lg:flex lg:items-start lg:gap-10">
        <CatalogSidebar dict={dict} locale={locale} categories={categories} activeCategoryId={category.id} />

        <div className="flex-1">
          <p className="mb-5 text-sm text-[var(--fg-muted)]">
            {dict.catalog.found}: <span className="font-semibold text-[var(--fg)]">{products.length}</span>
          </p>

          {products.length > 0 ? (
            <Reveal className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3 lg:gap-5 xl:grid-cols-4">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} locale={locale} fromLabel={dict.common.from} />
              ))}
            </Reveal>
          ) : (
            <p className="py-16 text-center text-[var(--fg-muted)]">{dict.catalog.empty}</p>
          )}
        </div>
      </div>
    </div>
  );
}
