"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/lib/products";
import type { Locale } from "@/lib/i18n/config";
import { img } from "@/lib/images";
import { formatPrice } from "@/lib/format";

export default function ProductCard({
  product,
  locale,
  fromLabel,
}: {
  product: Product;
  locale: Locale;
  fromLabel: string;
}) {
  const [active, setActive] = useState(0);
  const images = product.images.length > 0 ? product.images : ["granite-headstone-1"];

  return (
    <div className="card card-hover group flex flex-col overflow-hidden">
      <Link href={`/${locale}/product/${product.id}`} className="block">
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--surface-muted)]">
          <Image
            src={img(images[active], 600, 750)}
            alt={product.name[locale]}
            fill
            sizes="(min-width: 1024px) 280px, 45vw"
            className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/35 to-transparent opacity-0 transition group-hover:opacity-100" />
        </div>
      </Link>

      {images.length > 1 && (
        <div className="flex gap-1.5 border-b border-[var(--border)] p-2.5">
          {images.map((image, i) => (
            <button
              key={image + i}
              onClick={(e) => {
                e.preventDefault();
                setActive(i);
              }}
              className={`relative h-10 w-10 shrink-0 overflow-hidden rounded-md border transition ${
                active === i ? "border-[var(--accent)]" : "border-transparent opacity-60 hover:opacity-100"
              }`}
              aria-label={`Photo ${i + 1}`}
            >
              <Image src={img(image, 80, 80)} alt="" fill sizes="40px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      <Link href={`/${locale}/product/${product.id}`} className="flex flex-1 flex-col gap-1 p-4 lg:p-5">
        <h3 className="font-heading text-lg font-semibold leading-snug">{product.name[locale]}</h3>
        <p className="mt-auto pt-3 text-sm text-[var(--fg-muted)]">
          {fromLabel} <span className="font-semibold text-[var(--fg)]">{formatPrice(product.basePrice)}</span>
        </p>
      </Link>
    </div>
  );
}
