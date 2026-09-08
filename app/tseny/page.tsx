import Link from "next/link";
import type { Metadata } from "next";
import { SERVICES } from "@/content/services";
import { Container, SectionHead } from "@/components/Section";
import { Waves } from "@/components/Waves";
import { Faq } from "@/components/Faq";
import { Cta } from "@/components/Cta";
import { Jsonld } from "@/components/Jsonld";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, graph } from "@/lib/schema";
import { SITE } from "@/content/site";

export const metadata: Metadata = buildMetadata({
  title: "Цены на создание сайта в Узбекистане — прайс-лист 2026 | Innosoft",
  description:
    "Стоимость создания сайта: лендинг от 4 млн сум, корпоративный сайт от 9 млн, интернет-магазин от 18 млн. Что входит в цену и от чего она зависит.",
  path: "/tseny",
  keywords: ["создание сайта цена", "стоимость сайта", "цена разработки сайта", "заказать сайт цена"],
});

const crumbs = [
  { name: "Главная", url: "/" },
  { name: "Цены", url: "/tseny" },
];

const EXTRAS = [
  { name: "Дополнительный язык сайта", price: "+20–30% к стоимости" },
  { name: "Интеграция с 1С / МойСклад", price: "от 4 млн сум" },
  { name: "Подключение Payme / Click", price: "от 1,5 млн сум" },
  { name: "Личный кабинет пользователя", price: "от 5 млн сум" },
  { name: "Telegram-бот", price: "от 4 млн сум" },
  { name: "Мобильное приложение", price: "от 30 млн сум" },
  { name: "Копирайтинг под SEO", price: "от 300 тыс. сум / страница" },
  { name: "Продвижение после запуска", price: "от 3 млн сум / мес" },
];

const FAQ = [
  { q: "Почему цена указана «от»?", a: "Потому что объём работ отличается: лендинг из шести блоков и лендинг с квиз-калькулятором и интеграцией с CRM — разные проекты. Точная цена фиксируется после согласования структуры и не меняется в процессе." },
  { q: "Что входит в стоимость?", a: "Анализ бизнеса, техническое задание, UI/UX-дизайн, разработка, техническая SEO-подготовка, тестирование, перенос на хостинг и обучение работе с админ-панелью." },
  { q: "Есть ли скрытые платежи?", a: "Нет. Всё, что не входит в базовую стоимость, перечислено в разделе дополнительных работ и обсуждается до подписания договора." },
  { q: "Как построена оплата?", a: "Стандартно 50% предоплата и 50% после сдачи проекта. На крупных проектах оплата разбивается по этапам." },
  { q: "Работаете ли с юридическими лицами?", a: "Да. Заключаем договор, выставляем счёт, предоставляем счёт-фактуру и акт выполненных работ. Оплата в сумах на расчётный счёт." },
];

export default function PricingPage() {
  const tiers = SERVICES.find((s) => s.slug === "sozdanie-sayta-pod-klyuch")?.tiers ?? [];

  return (
    <>
      <Jsonld data={graph(breadcrumbSchema(crumbs), faqSchema(FAQ), {
        "@type": "OfferCatalog",
        name: "Цены на создание сайтов",
        url: `${SITE.url}/tseny`,
        itemListElement: SERVICES.map((s) => ({
          "@type": "Offer",
          name: s.h1,
          url: `${SITE.url}/${s.slug}`,
          priceCurrency: SITE.currency,
          description: s.priceFrom,
        })),
      })} />

      <section className="relative overflow-hidden bg-brand-800 pt-[110px] pb-16 text-white sm:pt-[140px] sm:pb-20">
        <Waves />
        <Container className="relative">
          <Breadcrumbs items={crumbs} light />
          <div className="rise max-w-2xl">
            <span className="eyebrow text-brand-300">Прайс-лист</span>
            <h1 className="display mt-4 text-[clamp(2.2rem,1.2rem+4vw,4rem)] text-white">
              Сколько стоит сайт
            </h1>
            <p className="mt-6 text-[1.0625rem] leading-relaxed text-brand-100">
              Честные ориентиры без «цены по запросу». Итоговая стоимость фиксируется в
              договоре после согласования структуры и не меняется в процессе работы.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-5 lg:grid-cols-3">
            {tiers.map((tier, i) => (
              <div
                key={tier.name}
                data-reveal
                style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
                className={`lift relative flex flex-col rounded-[28px] border p-8 ${
                  tier.highlight ? "border-brand-800 bg-brand-800 text-white" : "border-line bg-white"
                }`}
              >
                {tier.highlight && (
                  <span className="absolute right-7 top-7 rounded-full bg-white px-3 py-1 text-[11.5px] font-semibold text-brand-800">
                    Популярное
                  </span>
                )}
                <h2 className={`display text-[1.35rem] ${tier.highlight ? "text-white" : "text-ink"}`}>
                  {tier.name}
                </h2>
                <p className={`mt-1.5 text-[13.5px] ${tier.highlight ? "text-brand-200" : "text-muted"}`}>
                  {tier.best}
                </p>
                <p className={`display mt-6 text-[2rem] leading-none ${tier.highlight ? "text-white" : "text-brand-800"}`}>
                  {tier.price}
                </p>
                <p className={`mt-2 text-[13.5px] ${tier.highlight ? "text-brand-200" : "text-muted"}`}>
                  Срок: {tier.term}
                </p>
                <ul className={`mt-7 grid flex-1 gap-2.5 border-t pt-6 text-[14px] ${tier.highlight ? "border-white/20 text-brand-100" : "border-line text-muted"}`}>
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <span className={`mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full ${tier.highlight ? "bg-brand-300" : "bg-brand-600"}`} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="#zayavka"
                  className={`mt-7 rounded-full px-5 py-3.5 text-center display text-[14px] transition-colors ${
                    tier.highlight ? "bg-white text-brand-900 hover:bg-brand-100" : "bg-brand-800 text-white hover:bg-brand-700"
                  }`}
                >
                  Рассчитать проект
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-sand py-20 sm:py-24">
        <Container>
          <SectionHead index="01" eyebrow="Все услуги" title="Цены по направлениям" />
          <div className="overflow-hidden rounded-[26px] border border-line bg-white">
            {SERVICES.map((s, i) => (
              <Link
                key={s.slug}
                href={`/${s.slug}`}
                data-reveal
                className={`group flex flex-wrap items-center justify-between gap-4 px-6 py-5 transition-colors hover:bg-brand-50 sm:px-8 ${
                  i > 0 ? "border-t border-line" : ""
                }`}
              >
                <div className="flex items-center gap-5">
                  <span className="display text-[13px] text-brand-300">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <span className="display block text-[1.05rem] text-ink transition-colors group-hover:text-brand-800">
                      {s.h1}
                    </span>
                    <span className="mt-0.5 block text-[13px] text-muted">Срок: {s.term}</span>
                  </div>
                </div>
                <span className="display text-[1.05rem] text-brand-800">{s.priceFrom}</span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <SectionHead
            index="02"
            eyebrow="Дополнительно"
            title="Что оплачивается отдельно"
            text="Эти работы не входят в базовую стоимость, но часто нужны. Указываем цены заранее, чтобы не было сюрпризов при сдаче."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {EXTRAS.map((e, i) => (
              <div
                key={e.name}
                data-reveal
                style={{ "--reveal-delay": `${(i % 2) * 60}ms` } as React.CSSProperties}
                className="flex items-center justify-between gap-5 rounded-2xl border border-line bg-white px-6 py-5"
              >
                <span className="text-[15px] text-ink">{e.name}</span>
                <span className="shrink-0 text-[14px] font-semibold text-brand-800">{e.price}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-sand py-20 sm:py-24">
        <Container>
          <SectionHead index="03" eyebrow="FAQ" title="Вопросы о стоимости" align="center" />
          <div className="mx-auto max-w-3xl">
            <Faq items={FAQ} />
          </div>
        </Container>
      </section>

      <Cta source="Страница цен" />
    </>
  );
}
