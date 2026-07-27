import type { Metadata } from "next";
import { Inter, Cormorant_Garamond, Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { locales, isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import ThemeScript from "@/components/ThemeScript";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import settings from "@/data/settings.json";

const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-inter", display: "swap" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});
const manrope = Manrope({ subsets: ["latin", "cyrillic"], variable: "--font-manrope", display: "swap" });

const SITE_URL = "https://stonerip.com";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${dict.meta.siteName} — ${dict.meta.tagline}`,
      template: `%s — ${dict.meta.siteName}`,
    },
    description:
      locale === "ru"
        ? "Гранитные памятники от производителя: одинарные, двойные, мемориальные комплексы. Бесплатная 3D-визуализация, гарантия до 15 лет, доставка и установка по Украине."
        : "Гранітні пам'ятники від виробника: одинарні, подвійні, меморіальні комплекси. Безкоштовна 3D-візуалізація, гарантія до 15 років, доставка і встановлення по Україні.",
    alternates: {
      canonical: `/${locale}`,
      languages: {
        "ru-UA": "/ru",
        "uk-UA": "/ua",
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "ru" ? "ru_UA" : "uk_UA",
      siteName: dict.meta.siteName,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const dict = getDictionary(locale);

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "STONERIP",
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: settings.phoneHref,
      contactType: "customer service",
      areaServed: "UA",
      availableLanguage: ["Russian", "Ukrainian"],
    },
    sameAs: [settings.instagram, settings.telegram],
  };

  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "STONERIP",
    image: `${SITE_URL}/logo.png`,
    url: SITE_URL,
    telephone: settings.phoneHref,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: locale === "ru" ? settings.addressRu : settings.addressUa,
      addressCountry: "UA",
    },
    openingHours: "Mo-Sa 09:00-18:00",
  };

  return (
    <html
      lang={locale === "ru" ? "ru" : "uk"}
      className={`${inter.variable} ${cormorant.variable} ${manrope.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }} />
      </head>
      <body className="flex min-h-full flex-col antialiased">
        <Header dict={dict} locale={locale} />
        <main className="flex-1">{children}</main>
        <Footer dict={dict} locale={locale} />
      </body>
    </html>
  );
}
