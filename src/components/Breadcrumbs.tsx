import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function Breadcrumbs({ items, light }: { items: { name: string; href?: string }[]; light?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={`mb-6 flex flex-wrap items-center gap-1.5 text-xs ${light ? "text-white/35" : "text-[var(--fg-muted)]"}`}>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i > 0 && <ChevronRight size={12} />}
          {item.href ? (
            <Link href={item.href} className={`transition ${light ? "hover:text-white/70" : "hover:text-[var(--accent)]"}`}>
              {item.name}
            </Link>
          ) : (
            <span className={light ? "text-white/60" : "text-[var(--fg)]"}>{item.name}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
