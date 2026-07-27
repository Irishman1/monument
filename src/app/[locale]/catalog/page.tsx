import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { categories } from "@/lib/categories";
import { filterProducts, type CatalogFilters } from "@/lib/products";
import CatalogSidebar from "@/components/CatalogSidebar";
import CatalogSortBar from "@/components/CatalogSortBar";
import ProductCard from "@/components/ProductCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import Reveal from "@/components/Reveal";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.catalog.title,
    description: dict.catalog.subtitle,
    alternates: { canonical: `/${locale}/catalog` },
  };
}

export default async function CatalogPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  const sp = await searchParams;

  const filters: CatalogFilters = {
    categories: sp.cat ? (sp.cat.split(",").filter(Boolean) as CatalogFilters["categories"]) : undefined,
    materials: sp.material ? (sp.material.split(",").filter(Boolean) as CatalogFilters["materials"]) : undefined,
    forms: sp.form ? (sp.form.split(",").filter(Boolean) as CatalogFilters["forms"]) : undefined,
    priceMin: sp.priceMin ? Number(sp.priceMin) : undefined,
    priceMax: sp.priceMax ? Number(sp.priceMax) : undefined,
    sort: sp.sort as CatalogFilters["sort"],
  };

  const products = filterProducts(filters);

  return (
    <div className="container-page py-10 lg:py-14">
      <Breadcrumbs items={[{ name: dict.nav.home, href: `/${locale}` }, { name: dict.nav.catalog }]} />
      <h1 className="h-display text-4xl lg:text-5xl">{dict.catalog.title}</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[var(--fg-muted)]">{dict.catalog.subtitle}</p>

      <div className="mt-10 lg:flex lg:items-start lg:gap-10">
        <CatalogSidebar dict={dict} locale={locale} categories={categories} />

        <div className="flex-1">
          <CatalogSortBar dict={dict} count={products.length} />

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
