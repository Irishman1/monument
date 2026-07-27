"use client";

import Link from "next/link";
import Image from "next/image";
import { use, useEffect, useState } from "react";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/i18n/config";
import { useCartStore, cartTotal } from "@/lib/cart-store";
import { formatPrice } from "@/lib/format";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function CartPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = use(params);
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  const items = useCartStore((s) => s.items);
  const removeItem = useCartStore((s) => s.removeItem);
  const setQuantity = useCartStore((s) => s.setQuantity);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const total = mounted ? cartTotal(items) : 0;

  return (
    <div className="container-page py-10 lg:py-14">
      <Breadcrumbs items={[{ name: dict.nav.home, href: `/${locale}` }, { name: dict.nav.cart }]} />
      <h1 className="h-display text-4xl lg:text-5xl">{dict.cart.title}</h1>

      {!mounted || items.length === 0 ? (
        mounted && (
          <div className="flex flex-col items-center gap-4 py-24 text-center">
            <ShoppingBag size={40} className="text-[var(--fg-muted)]" />
            <h2 className="font-heading text-xl font-semibold">{dict.cart.empty}</h2>
            <p className="max-w-sm text-sm text-[var(--fg-muted)]">{dict.cart.emptyText}</p>
            <Link href={`/${locale}/catalog`} className="btn btn-primary mt-2">
              {dict.cart.toCatalog}
            </Link>
          </div>
        )
      ) : (
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]">
          <div className="flex flex-col divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {items.map((item) => (
              <div key={item.optionsKey} className="flex gap-4 py-5">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[var(--radius-card)] bg-[var(--surface-muted)]">
                  <Image src={item.image} alt={item.name} fill sizes="96px" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="font-heading font-semibold">{item.name}</h3>
                    <p className="mt-1 text-xs text-[var(--fg-muted)]">
                      {item.heightLabel} · {item.thicknessLabel}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 rounded-full border border-[var(--border)] px-1 py-1">
                      <button onClick={() => setQuantity(item.optionsKey, item.quantity - 1)} className="p-1.5">
                        <Minus size={13} />
                      </button>
                      <span className="w-5 text-center text-sm">{item.quantity}</span>
                      <button onClick={() => setQuantity(item.optionsKey, item.quantity + 1)} className="p-1.5">
                        <Plus size={13} />
                      </button>
                    </div>
                    <span className="font-semibold">{formatPrice(item.unitPrice * item.quantity)}</span>
                  </div>
                </div>
                <button
                  onClick={() => removeItem(item.optionsKey)}
                  className="self-start text-[var(--fg-muted)] hover:text-red-600"
                  aria-label={dict.cart.remove}
                >
                  <Trash2 size={17} />
                </button>
              </div>
            ))}
          </div>

          <div className="card h-fit p-6">
            <div className="flex justify-between text-sm text-[var(--fg-muted)]">
              <span>{dict.cart.subtotal}</span>
              <span>{formatPrice(total)}</span>
            </div>
            <div className="mt-3 flex justify-between border-t border-[var(--border)] pt-3 font-heading text-lg font-semibold">
              <span>{dict.cart.total}</span>
              <span>{formatPrice(total)}</span>
            </div>
            <Link href={`/${locale}/checkout`} className="btn btn-primary mt-6 w-full justify-center">
              {dict.cart.checkout}
            </Link>
            <Link href={`/${locale}/catalog`} className="btn btn-outline mt-3 w-full justify-center">
              {dict.cart.continue}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
