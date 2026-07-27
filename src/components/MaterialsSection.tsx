import Image from "next/image";
import type { Dictionary } from "@/lib/i18n/dictionaries/ru";
import type { Locale } from "@/lib/i18n/config";
import { img } from "@/lib/images";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const MATERIALS: {
  id: string;
  image: string;
  text: { ru: string; ua: string };
  large?: boolean;
  combinedWith?: string;
}[] = [
  {
    id: "black-granite",
    image: "black-granite-texture-2",
    text: { ru: "Плотный, морозостойкий, глубокий тон — база большинства моделей", ua: "Щільний, морозостійкий, глибокий тон — база більшості моделей" },
    large: true,
  },
  {
    id: "grey-granite",
    image: "px-mat-grey",
    text: { ru: "Мягкий перелив, классика форм", ua: "М'який перелив, класика форм" },
  },
  {
    id: "red-granite",
    image: "px-mat-red",
    text: { ru: "Тёплый оттенок, редкая порода", ua: "Теплий відтінок, рідкісна порода" },
  },
  {
    id: "white-marble",
    image: "px-mat-white",
    text: { ru: "Светлый мрамор для художественных работ", ua: "Світлий мармур для художніх робіт" },
  },
  {
    id: "combined",
    image: "black-granite-texture-2",
    text: { ru: "Контраст двух пород в одном изделии", ua: "Контраст двох порід в одному виробі" },
    combinedWith: "px-mat-white",
  },
];

export default function MaterialsSection({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  return (
    <section className="relative overflow-hidden bg-[#0f0e0c] py-14 lg:py-20">
      <div className="bg-noise absolute inset-0 opacity-50" />
      <div className="container-page relative">
        <Reveal className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={locale === "ru" ? "Материалы" : "Матеріали"}
            title={locale === "ru" ? "Из какого камня делаем" : "З якого каменю робимо"}
            subtitle={
              locale === "ru"
                ? "Подбираем породу под бюджет и назначение — от практичного гранита до мрамора для художественных работ."
                : "Підбираємо породу під бюджет і призначення — від практичного граніту до мармуру для художніх робіт."
            }
            light
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-3 lg:auto-rows-[195px] lg:gap-4">
          {MATERIALS.map((m, i) => (
            <Reveal
              key={m.id + i}
              delay={i * 0.06}
              className={`group relative overflow-hidden rounded-2xl border border-white/10 transition-colors duration-500 hover:border-white/30 ${
                m.large ? "col-span-2 aspect-[4/3] lg:col-span-1 lg:row-span-2 lg:aspect-auto" : "aspect-[4/5] lg:aspect-auto"
              }`}
            >
              <Image
                src={img(m.image, m.large ? 900 : 600, m.large ? 1100 : 700)}
                alt={dict.materials[m.id as keyof typeof dict.materials]}
                fill
                sizes={m.large ? "(min-width: 1024px) 33vw, 90vw" : "(min-width: 1024px) 22vw, 45vw"}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              {m.combinedWith && (
                <Image
                  src={img(m.combinedWith, 600, 700)}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 22vw, 45vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  style={{ clipPath: "polygon(100% 0, 100% 100%, 45% 100%)" }}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent transition-opacity duration-500 group-hover:from-black/90" />
              <span
                className="absolute left-4 top-4 font-heading text-[13px] font-bold text-white/50"
                style={{ WebkitTextStroke: "1px rgba(255,255,255,0.5)" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className={`absolute inset-x-0 bottom-0 p-4 lg:p-5 ${m.large ? "lg:p-7" : ""}`}>
                <h3 className={`h-display text-balance text-white ${m.large ? "text-xl lg:text-2xl" : "text-base"}`}>
                  {dict.materials[m.id as keyof typeof dict.materials]}
                </h3>
                <p
                  className={`mt-1.5 text-white/55 ${
                    m.large ? "max-w-xs text-sm leading-relaxed" : "hidden text-xs leading-snug sm:block"
                  }`}
                >
                  {m.text[locale]}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
