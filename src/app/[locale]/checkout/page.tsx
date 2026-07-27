"use client";

import Link from "next/link";
import Image from "next/image";
import { use, useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/i18n/config";
import { useCartStore, cartTotal } from "@/lib/cart-store";
import { formatPrice } from "@/lib/format";
import { isValidUaPhone } from "@/lib/phone";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function CheckoutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = use(params);
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  const items = useCartStore((s) => s.items);
  const clear = useCartStore((s) => s.clear);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle");

  const total = mounted ? cartTotal(items) : 0;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors: typeof errors = {};
    if (name.trim().length < 2) nextErrors.name = dict.checkout.invalidName;
    if (!isValidUaPhone(phone)) nextErrors.phone = dict.checkout.invalidPhone;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");
    try {
      await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          comment,
          source: "checkout",
          items: items.map((i) => ({ productId: i.productId, name: i.name, price: i.unitPrice, quantity: i.quantity })),
          total,
        }),
      });
      clear();
      setStatus("done");
    } catch {
      setStatus("idle");
    }
  }

  if (status === "done") {
    return (
      <div className="container-page flex flex-col items-center gap-4 py-28 text-center">
        <CheckCircle2 size={48} className="text-[var(--accent)]" />
        <h1 className="font-heading text-2xl font-semibold">{dict.checkout.successTitle}</h1>
        <p className="max-w-sm text-sm text-[var(--fg-muted)]">{dict.checkout.successText}</p>
        <Link href={`/${locale}`} className="btn btn-primary mt-2">
          {dict.checkout.backHome}
        </Link>
      </div>
    );
  }

  return (
    <div className="container-page py-10 lg:py-14">
      <Breadcrumbs items={[{ name: dict.nav.home, href: `/${locale}` }, { name: dict.cart.title, href: `/${locale}/cart` }, { name: dict.checkout.title }]} />
      <h1 className="h-display text-4xl lg:text-5xl">{dict.checkout.title}</h1>
      <p className="mt-3 max-w-xl text-[15px] text-[var(--fg-muted)]">{dict.checkout.subtitle}</p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={dict.checkout.name}
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm outline-none focus:border-[var(--accent)]"
            />
            {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
          </div>
          <div>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={dict.checkout.phone}
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm outline-none focus:border-[var(--accent)]"
            />
            {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
          </div>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder={dict.checkout.comment}
            rows={4}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm outline-none focus:border-[var(--accent)]"
          />
          <button type="submit" disabled={status === "submitting" || items.length === 0} className="btn btn-primary mt-2 w-fit">
            {status === "submitting" ? "…" : dict.checkout.submit}
          </button>
        </form>

        <div className="card h-fit p-6">
          <h2 className="mb-4 font-heading text-lg font-semibold">{dict.checkout.orderSummary}</h2>
          <div className="flex flex-col gap-3">
            {items.map((item) => (
              <div key={item.optionsKey} className="flex items-center gap-3">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[var(--radius-card)] bg-[var(--surface-muted)]">
                  <Image src={item.image} alt={item.name} fill sizes="56px" className="object-cover" />
                </div>
                <div className="flex-1 text-sm">
                  <p className="font-medium leading-tight">{item.name}</p>
                  <p className="text-xs text-[var(--fg-muted)]">
                    {item.quantity} × {formatPrice(item.unitPrice)}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 flex justify-between border-t border-[var(--border)] pt-4 font-heading text-lg font-semibold">
            <span>{dict.cart.total}</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
