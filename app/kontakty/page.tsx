import type { Metadata } from "next";
import { SITE } from "@/content/site";
import { Container } from "@/components/Section";
import { Waves } from "@/components/Waves";
import { LeadForm } from "@/components/LeadForm";
import { Jsonld } from "@/components/Jsonld";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, graph } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "Контакты — заказать создание сайта в Ташкенте | Innosoft",
  description:
    "Свяжитесь с нами, чтобы заказать создание сайта: телефон, Telegram, email и адрес офиса в Ташкенте. Расчёт стоимости проекта за 15 минут.",
  path: "/kontakty",
  keywords: ["заказать сайт Ташкент", "контакты веб студии", "создание сайта контакты"],
});

const crumbs = [
  { name: "Главная", url: "/" },
  { name: "Контакты", url: "/kontakty" },
];

export default function ContactsPage() {
  return (
    <>
      <Jsonld data={graph(breadcrumbSchema(crumbs), {
        "@type": "ContactPage",
        name: "Контакты",
        url: `${SITE.url}/kontakty`,
        inLanguage: "ru-UZ",
      })} />

      <section className="relative overflow-hidden bg-brand-800 pt-[110px] pb-20 text-white sm:pt-[140px] sm:pb-28">
        <Waves />
        <div className="frame-line pointer-events-none absolute inset-x-5 top-6 bottom-0 hidden lg:block" aria-hidden="true" />
        <Container className="relative">
          <Breadcrumbs items={crumbs} light />
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
            <div className="rise">
              <span className="eyebrow text-brand-300">Контакты</span>
              <h1 className="display mt-4 text-[clamp(2.2rem,1.2rem+4vw,4rem)] text-white">
                Обсудим ваш проект
              </h1>
              <p className="mt-6 max-w-md text-[1.0625rem] leading-relaxed text-brand-100">
                Опишите задачу — вернёмся с расчётом стоимости, сроками и примерами
                похожих проектов. Бесплатно и без обязательств.
              </p>

              <dl className="mt-10 grid gap-6">
                <div>
                  <dt className="text-[13px] text-brand-300">Телефон</dt>
                  <dd className="mt-1">
                    <a href={`tel:${SITE.phoneHref}`} className="display text-2xl text-white transition-colors hover:text-brand-300">
                      {SITE.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] text-brand-300">Telegram</dt>
                  <dd className="mt-1">
                    <a href={SITE.telegram} target="_blank" rel="noopener noreferrer" className="display text-xl text-white transition-colors hover:text-brand-300">
                      {SITE.telegram.replace("https://t.me/", "@")}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] text-brand-300">Email</dt>
                  <dd className="mt-1">
                    <a href={`mailto:${SITE.email}`} className="display text-xl text-white transition-colors hover:text-brand-300">
                      {SITE.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] text-brand-300">Офис</dt>
                  <dd className="mt-1 text-[16px] text-white">
                    <a
                      href={SITE.map}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-grow transition-colors hover:text-brand-300"
                    >
                      {SITE.address.street}, {SITE.address.city} {SITE.address.postal}
                    </a>
                    <span className="mt-1 block text-[14px] text-brand-200">{SITE.hours.label}</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] text-brand-300">География работы</dt>
                  <dd className="mt-1 text-[15px] text-brand-100">
                    Ташкент, Самарканд, Бухара, Наманган, Андижан, Фергана, Нукус —
                    весь Узбекистан
                  </dd>
                </div>
              </dl>
            </div>

            <div id="zayavka" data-reveal style={{ "--reveal-delay": "100ms" } as React.CSSProperties}>
              <LeadForm source="Страница контактов" />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
