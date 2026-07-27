import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import settings from "@/data/settings.json";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionHeading from "@/components/SectionHeading";
import ConfiguratorOrderCta from "@/components/ConfiguratorOrderCta";
import Reveal from "@/components/Reveal";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.configuratorPage.title,
    description: dict.configuratorPage.subtitle,
    alternates: { canonical: `/${locale}/configurator` },
  };
}

export default async function ConfiguratorPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const dict = getDictionary(locale);

  return (
    <div className="container-page py-10 lg:py-14">
      <Breadcrumbs items={[{ name: dict.nav.home, href: `/${locale}` }, { name: dict.nav.configurator }]} />
      <Reveal>
        <SectionHeading title={dict.configuratorPage.title} subtitle={dict.configuratorPage.subtitle} />
      </Reveal>

      <Reveal delay={0.1} className="mt-8 overflow-hidden rounded-[var(--radius-card)] border border-[var(--border)] shadow-sm">
        <iframe
          src={settings.configuratorUrl}
          title="Конструктор памятника"
          style={{ width: "100%", height: "950px", border: 0, display: "block" }}
          allowFullScreen
        />
      </Reveal>

      <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl text-sm text-[var(--fg-muted)]">{dict.configuratorPage.ctaAfter}</p>
        <ConfiguratorOrderCta dict={dict} />
      </div>

      <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-14">
        <h2 className="font-heading text-2xl font-semibold">{dict.configuratorPage.stepsTitle}</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {dict.configuratorPage.steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.08} className="card p-5">
              <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent)] text-sm font-semibold text-[var(--accent-fg)]">
                {i + 1}
              </span>
              <h3 className="font-heading text-base font-semibold">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-muted)]">{step.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
