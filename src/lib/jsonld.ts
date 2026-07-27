const SITE_URL = "https://stonerip.com";

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.url}`,
    })),
  };
}

export function itemListJsonLd(products: { id: string; name: string; image: string }[], locale: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/${locale}/product/${p.id}`,
      name: p.name,
      image: p.image,
    })),
  };
}

export function productJsonLd(product: {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
}, locale: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.image,
    url: `${SITE_URL}/${locale}/product/${product.id}`,
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "UAH",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/${locale}/product/${product.id}`,
    },
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
