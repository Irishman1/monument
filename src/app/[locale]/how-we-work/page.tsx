import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import Breadcrumbs from "@/components/Breadcrumbs";
import Reveal from "@/components/Reveal";
import { ShieldCheck } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.howWeWork.title,
    description: dict.howWeWork.subtitle,
    alternates: { canonical: `/${locale}/how-we-work` },
  };
}

export default async function HowWeWorkPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const dict = getDictionary(locale);

  return (
    <>
      {/* Hero */}
      <div className="relative overflow-hidden bg-[#0f0e0c] py-16 lg:py-24">
        <div className="bg-noise absolute inset-0 opacity-50" />
        <div className="container-page relative">
          <Breadcrumbs
            items={[{ name: dict.nav.home, href: `/${locale}` }, { name: dict.nav.howWeWork }]}
            light
          />
          <Reveal className="mt-6 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/30">
              {locale === "ru" ? "Наш процесс" : "Наш процес"}
            </p>
            <h1 className="h-display mt-3 text-4xl text-white lg:text-6xl">{dict.howWeWork.title}</h1>
            <p className="mt-4 text-[16px] leading-relaxed text-white/50 lg:text-lg">{dict.howWeWork.subtitle}</p>
          </Reveal>
        </div>
      </div>

      {/* Steps */}
      <div className="container-page py-16 lg:py-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {dict.howWeWork.steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.06} className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-6 transition-all hover:border-[var(--accent)]/30 hover:shadow-[var(--shadow-md)]">
              <div className="flex items-center justify-between">
                <span className="font-heading text-4xl font-bold text-[var(--fg)]/25 transition-colors group-hover:text-[var(--accent)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="h-px flex-1 mx-4 bg-[var(--border)]" />
              </div>
              <h3 className="mt-5 font-heading text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">{step.text}</p>
            </Reveal>
          ))}
        </div>

        {/* Guarantee banner */}
        <Reveal className="mt-16 overflow-hidden rounded-2xl bg-[#0f0e0c]">
          <div className="bg-noise relative flex flex-col items-start gap-5 p-8 sm:flex-row sm:items-center lg:p-10">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#c9a227]/15">
              <ShieldCheck size={26} className="text-[#c9a227]" />
            </div>
            <div>
              <h3 className="font-heading text-xl font-semibold text-white">{dict.howWeWork.guaranteeTitle}</h3>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-white/50">{dict.howWeWork.guaranteeText}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </>
  );
}
