"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { useCartStore, cartCount } from "@/lib/cart-store";
import type { Locale } from "@/lib/i18n/config";

export default function CartButton({ locale }: { locale: Locale }) {
  const items = useCartStore((s) => s.items);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  const count = mounted ? cartCount(items) : 0;

  return (
    <Link
      href={`/${locale}/cart`}
      className="relative inline-flex items-center justify-center rounded-full border border-white/20 p-2.5 text-white/70 transition hover:border-white hover:text-white"
      aria-label="Cart"
    >
      <ShoppingBag size={18} />
      {count > 0 && (
        <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--accent)] px-1 text-[10px] font-bold text-[var(--accent-fg)]">
          {count}
        </span>
      )}
    </Link>
  );
}
