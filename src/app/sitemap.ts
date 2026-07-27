import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";
import { categories } from "@/lib/categories";
import { products } from "@/lib/products";

const SITE_URL = "https://stonerip.com";

const staticPaths = ["", "/catalog", "/configurator", "/how-we-work", "/faq", "/contacts"];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const p of staticPaths) {
      entries.push({
        url: `${SITE_URL}/${locale}${p}`,
        changeFrequency: p === "" ? "daily" : "weekly",
        priority: p === "" ? 1 : 0.8,
      });
    }
    for (const category of categories) {
      entries.push({
        url: `${SITE_URL}/${locale}/catalog/${category.slug[locale]}`,
        changeFrequency: "weekly",
        priority: 0.9,
      });
    }
    for (const product of products) {
      entries.push({
        url: `${SITE_URL}/${locale}/product/${product.id}`,
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  }

  return entries;
}
