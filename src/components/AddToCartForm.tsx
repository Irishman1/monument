"use client";

import { useMemo, useState } from "react";
import { Check, ShoppingBag, Phone } from "lucide-react";
import type { Product } from "@/lib/products";
import type { Dictionary } from "@/lib/i18n/dictionaries/ru";
import type { Locale } from "@/lib/i18n/config";
import { useCartStore } from "@/lib/cart-store";
import { formatPrice } from "@/lib/format";
import { img } from "@/lib/images";
import QuickOrderModal from "./QuickOrderModal";

export default function AddToCartForm({ product, dict, locale }: { product: Product; dict: Dictionary; locale: Locale }) {
  const [height, setHeight] = useState(product.heightOptions[1]?.value ?? product.heightOptions[0].value);
  const [thickness, setThickness] = useState(product.thicknessOptions[1]?.value ?? product.thicknessOptions[0].value);
  const [added, setAdded] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  const heightOpt = product.heightOptions.find((o) => o.value === height)!;
  const thicknessOpt = product.thicknessOptions.find((o) => o.value === thickness)!;

  const price = useMemo(
    () => product.basePrice + heightOpt.priceDelta + thicknessOpt.priceDelta,
    [product.basePrice, heightOpt, thicknessOpt],
  );

  function handleAdd() {
    addItem({
      productId: product.id,
      name: product.name[locale],
      image: img(product.images[0], 300, 300),
      unitPrice: price,
      quantity: 1,
      heightLabel: locale === "ru" ? heightOpt.labelRu : heightOpt.labelUa,
      thicknessLabel: locale === "ru" ? thicknessOpt.labelRu : thicknessOpt.labelUa,
      optionsKey: `${product.id}-${height}-${thickness}`,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="card p-6">
      <div>
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[var(--fg-muted)]">
          {dict.product.height}
        </label>
        <div className="flex flex-wrap gap-2">
          {product.heightOptions.map((o) => (
            <button
              key={o.value}
              onClick={() => setHeight(o.value)}
              className={`rounded-[var(--radius-btn)] border px-3.5 py-2 text-sm transition ${
                height === o.value
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                  : "border-[var(--border)] hover:border-[var(--accent)]"
              }`}
            >
              {locale === "ru" ? o.labelRu : o.labelUa}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[var(--fg-muted)]">
          {dict.product.thickness}
        </label>
        <div className="flex flex-wrap gap-2">
          {product.thicknessOptions.map((o) => (
            <button
              key={o.value}
              onClick={() => setThickness(o.value)}
              className={`rounded-[var(--radius-btn)] border px-3.5 py-2 text-sm transition ${
                thickness === o.value
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                  : "border-[var(--border)] hover:border-[var(--accent)]"
              }`}
            >
              {locale === "ru" ? o.labelRu : o.labelUa}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-baseline gap-2 border-t border-[var(--border)] pt-5">
        <span className="text-sm text-[var(--fg-muted)]">{dict.product.priceFrom}</span>
        <span className="font-heading text-2xl font-bold">{formatPrice(price)}</span>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <button onClick={handleAdd} className="btn btn-primary flex-1 justify-center">
          {added ? <Check size={16} /> : <ShoppingBag size={16} />}
          {added ? dict.product.added : dict.product.addToCart}
        </button>
        <button onClick={() => setModalOpen(true)} className="btn btn-outline flex-1 justify-center">
          <Phone size={15} />
          {dict.product.consultation}
        </button>
      </div>

      <QuickOrderModal
        dict={dict}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        source="quick-order"
        items={[{ productId: product.id, name: product.name[locale], price, quantity: 1 }]}
        total={price}
      />
    </div>
  );
}
