import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getProductById, getSimilarProducts, products } from "@/lib/products";
import { getCategoryById } from "@/lib/categories";
import { img } from "@/lib/images";
import Breadcrumbs from "@/components/Breadcrumbs";
import AddToCartForm from "@/components/AddToCartForm";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";
import Reveal from "@/components/Reveal";
import { breadcrumbJsonLd, productJsonLd } from "@/lib/jsonld";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}): Promise<Metadata> {
  const { locale, id } = await params;
  if (!isLocale(locale)) return {};
  const product = getProductById(id);
  if (!product) return {};
  return {
    title: product.name[locale],
    description: product.description[locale],
    alternates: { canonical: `/${locale}/product/${product.id}` },
    openGraph: { images: [img(product.images[0], 1200, 1200)] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale: raw, id } = await params;
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  const product = getProductById(id);
  if (!product) notFound();
  const category = getCategoryById(product.categoryId)!;
  const similar = getSimilarProducts(product, 4);

  const breadcrumbItems = [
    { name: dict.nav.home, url: `/${locale}` },
    { name: dict.nav.catalog, url: `/${locale}/catalog` },
    { name: category.name[locale], url: `/${locale}/catalog/${category.slug[locale]}` },
    { name: product.name[locale], url: `/${locale}/product/${product.id}` },
  ];

  const ld = productJsonLd(
    {
      id: product.id,
      name: product.name[locale],
      description: product.description[locale],
      image: img(product.images[0], 1200, 1200),
      price: product.basePrice,
    },
    locale,
  );

  return (
    <div className="container-page py-10 lg:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(breadcrumbItems)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <Breadcrumbs
        items={[
          { name: dict.nav.home, href: `/${locale}` },
          { name: dict.product.breadcrumbCatalog, href: `/${locale}/catalog` },
          { name: category.name[locale], href: `/${locale}/catalog/${category.slug[locale]}` },
          { name: product.name[locale] },
        ]}
      />

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <Reveal>
          <ProductGallery images={product.images} alt={product.name[locale]} />
        </Reveal>

        <Reveal delay={0.1}>
          <span className="eyebrow text-[var(--accent)]">{category.name[locale]}</span>
          <h1 className="h-display text-balance mt-4 text-4xl leading-[1.02] lg:text-5xl">{product.name[locale]}</h1>
          <p className="mt-4 text-[15px] leading-relaxed text-[var(--fg-muted)]">{product.description[locale]}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3.5 py-1.5 text-xs font-medium text-[var(--fg-muted)]">
              {dict.product.sku}: <span className="text-[var(--fg)]">{product.id.toUpperCase()}</span>
            </span>
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3.5 py-1.5 text-xs font-medium text-[var(--fg-muted)]">
              {dict.product.material}: <span className="text-[var(--fg)]">{dict.materials[product.material]}</span>
            </span>
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3.5 py-1.5 text-xs font-medium text-[var(--fg-muted)]">
              {dict.product.form}: <span className="text-[var(--fg)]">{dict.forms[product.form]}</span>
            </span>
          </div>

          <div className="mt-5 rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-4">
            <h2 className="mb-2.5 text-xs font-semibold uppercase tracking-widest text-[var(--fg-muted)]">
              {dict.product.includesTitle}
            </h2>
            <ul className="grid grid-cols-1 gap-x-4 gap-y-1.5 text-sm sm:grid-cols-2">
              {product.includes[locale].map((inc) => (
                <li key={inc} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  {inc}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6">
            <AddToCartForm product={product} dict={dict} locale={locale} />
          </div>
        </Reveal>
      </div>

      {similar.length > 0 && (
        <div className="mt-16">
          <h2 className="mb-6 font-heading text-2xl font-semibold">{dict.product.similarTitle}</h2>
          <Reveal className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
            {similar.map((p) => (
              <ProductCard key={p.id} product={p} locale={locale} fromLabel={dict.common.from} />
            ))}
          </Reveal>
        </div>
      )}
    </div>
  );
}
