import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import settings from "@/data/settings.json";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.contactsPage.title,
    description: dict.contactsPage.subtitle,
    alternates: { canonical: `/${locale}/contacts` },
  };
}

export default async function ContactsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  const address = locale === "ru" ? settings.addressRu : settings.addressUa;
  const workHours = locale === "ru" ? settings.workHoursRu : settings.workHoursUa;

  const items = [
    { icon: Phone, label: dict.contactsPage.phone, value: settings.phone, href: `tel:${settings.phoneHref}` },
    { icon: Mail, label: "Email", value: settings.email, href: `mailto:${settings.email}` },
    { icon: MapPin, label: dict.contactsPage.address, value: address },
    { icon: Clock, label: dict.contactsPage.workHours, value: workHours },
  ];

  return (
    <div className="container-page py-10 lg:py-14">
      <Breadcrumbs items={[{ name: dict.nav.home, href: `/${locale}` }, { name: dict.nav.contacts }]} />
      <Reveal>
        <SectionHeading title={dict.contactsPage.title} subtitle={dict.contactsPage.subtitle} />
      </Reveal>

      <div className="mt-10 grid items-start gap-10 lg:grid-cols-2">
        <Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {items.map((item) => (
              <div key={item.label} className="card p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-fg)]">
                  <item.icon size={17} />
                </div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--fg-muted)]">{item.label}</p>
                {item.href ? (
                  <a href={item.href} className="mt-1 block text-sm font-medium transition hover:text-[var(--accent)]">
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-1 text-sm font-medium">{item.value}</p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-[var(--fg-muted)]">
              {dict.contactsPage.messengers}
            </p>
            <div className="flex gap-3">
              <a href={settings.telegram} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                <Send size={15} />
                Telegram
              </a>
              <a href={settings.viber} className="btn btn-outline">
                Viber
              </a>
            </div>
          </div>

          <div className="mt-8 aspect-video overflow-hidden rounded-[var(--radius-card)] border border-[var(--border)]">
            <iframe
              title="map"
              className="h-full w-full"
              loading="lazy"
              src="https://www.openstreetmap.org/export/embed.html?bbox=34.9%2C48.42%2C35.1%2C48.52&layer=mapnik"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1} className="card p-7">
          <h2 className="font-heading text-xl font-semibold">{dict.contactsPage.formTitle}</h2>
          <p className="mt-1.5 text-sm text-[var(--fg-muted)]">{dict.contactsPage.formText}</p>
          <div className="mt-6">
            <ContactForm dict={dict} />
          </div>
        </Reveal>
      </div>
    </div>
  );
}
