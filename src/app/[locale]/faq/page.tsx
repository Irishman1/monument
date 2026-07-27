import type { Metadata } from "next";
import Link from "next/link";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionHeading from "@/components/SectionHeading";
import FaqAccordion from "@/components/FaqAccordion";
import Reveal from "@/components/Reveal";
import faqData from "@/data/faq.json";
import { faqJsonLd } from "@/lib/jsonld";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.faqPage.title,
    description: dict.faqPage.subtitle,
    alternates: { canonical: `/${locale}/faq` },
  };
}

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const dict = getDictionary(locale);

  const ld = faqJsonLd(faqData.map((f) => ({ question: f.question[locale], answer: f.answer[locale] })));

  return (
    <div className="container-page py-10 lg:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Breadcrumbs items={[{ name: dict.nav.home, href: `/${locale}` }, { name: dict.nav.faq }]} />
      <Reveal>
        <SectionHeading title={dict.faqPage.title} subtitle={dict.faqPage.subtitle} align="center" />
      </Reveal>

      <Reveal delay={0.1} className="mx-auto mt-10 max-w-3xl">
        <FaqAccordion items={faqData} locale={locale} />
      </Reveal>

      <Reveal className="card mx-auto mt-10 flex max-w-3xl flex-col items-start gap-4 p-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-heading text-lg font-semibold">{dict.faqPage.stillQuestions}</h3>
          <p className="mt-1.5 text-sm text-[var(--fg-muted)]">{dict.faqPage.stillQuestionsText}</p>
        </div>
        <Link href={`/${locale}/contacts`} className="btn btn-primary shrink-0">
          {dict.faqPage.contactUs}
        </Link>
      </Reveal>
    </div>
  );
}
