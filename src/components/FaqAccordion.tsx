"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";

interface FaqItem {
  id: string;
  question: { ru: string; ua: string };
  answer: { ru: string; ua: string };
}

export default function FaqAccordion({ items, locale }: { items: FaqItem[]; locale: Locale }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span className="font-heading text-base font-semibold sm:text-lg">{item.question[locale]}</span>
              <ChevronDown size={18} className={`shrink-0 transition-transform ${isOpen ? "rotate-180 text-[var(--accent)]" : ""}`} />
            </button>
            {isOpen && (
              <p className="animate-fade-up max-w-3xl pb-5 text-sm leading-relaxed text-[var(--fg-muted)]">
                {item.answer[locale]}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
