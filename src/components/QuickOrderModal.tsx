"use client";

import { useState } from "react";
import { X, CheckCircle2 } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries/ru";
import { isValidUaPhone } from "@/lib/phone";

interface Props {
  dict: Dictionary;
  open: boolean;
  onClose: () => void;
  source?: "quick-order" | "configurator" | "checkout";
  items?: { productId?: string; name: string; price: number; quantity: number }[];
  total?: number;
}

export default function QuickOrderModal({ dict, open, onClose, source = "quick-order", items = [], total = 0 }: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle");

  if (!open) return null;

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
        body: JSON.stringify({ name, phone, items, total, source }),
      });
      setStatus("done");
    } catch {
      setStatus("idle");
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div
        className="card relative w-full max-w-md p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute right-4 top-4 text-[var(--fg-muted)] hover:text-[var(--fg)]" aria-label={dict.checkout.close}>
          <X size={20} />
        </button>

        {status === "done" ? (
          <div className="flex flex-col items-center py-6 text-center">
            <CheckCircle2 size={44} className="mb-4 text-[var(--accent)]" />
            <h3 className="font-heading text-xl font-semibold">{dict.checkout.successTitle}</h3>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">{dict.checkout.successText}</p>
          </div>
        ) : (
          <>
            <h3 className="font-heading text-xl font-semibold">{dict.checkout.quickTitle}</h3>
            <p className="mt-1.5 text-sm text-[var(--fg-muted)]">{dict.checkout.quickSubtitle}</p>
            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
              <div>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={dict.common.namePlaceholder}
                  className="w-full rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm outline-none focus:border-[var(--accent)]"
                />
                {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
              </div>
              <div>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={dict.common.phonePlaceholder}
                  className="w-full rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm outline-none focus:border-[var(--accent)]"
                />
                {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
              </div>
              <button type="submit" disabled={status === "submitting"} className="btn btn-primary mt-1 justify-center">
                {status === "submitting" ? "…" : dict.checkout.quickSubmit}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
