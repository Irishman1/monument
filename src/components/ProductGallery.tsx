"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { img } from "@/lib/images";

export default function ProductGallery({ images, alt }: { images: string[]; alt: string }) {
  const [active, setActive] = useState(0);
  const list = images.length > 0 ? images : ["granite-headstone-1"];

  function prev() {
    setActive((a) => (a - 1 + list.length) % list.length);
  }
  function next() {
    setActive((a) => (a + 1) % list.length);
  }

  return (
    <div>
      <div className="group relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--surface-muted)]">
        <Image
          key={active}
          src={img(list[active], 1000, 750)}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 560px, 100vw"
          className="animate-fade-up object-cover"
          priority={active === 0}
        />
        {list.length > 1 && (
          <>
            <button
              onClick={prev}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur transition group-hover:opacity-100 hover:bg-black/70"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur transition group-hover:opacity-100 hover:bg-black/70"
            >
              <ChevronRight size={18} />
            </button>
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {list.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full bg-white transition-all ${i === active ? "w-5 opacity-100" : "w-1.5 opacity-50"}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {list.length > 1 && (
        <div className="mt-3 flex gap-2.5">
          {list.map((image, i) => (
            <button
              key={image + i}
              onClick={() => setActive(i)}
              className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition sm:h-20 sm:w-20 ${
                active === i ? "border-[var(--accent)]" : "border-transparent opacity-55 hover:opacity-100"
              }`}
            >
              <Image src={img(image, 160, 160)} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
