import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES, getService } from "@/content/services";
import { WORKS } from "@/content/portfolio";
import { Container, SectionHead } from "@/components/Section";
import { Waves } from "@/components/Waves";
import { Faq } from "@/components/Faq";
import { Cta } from "@/components/Cta";
import { WorkCard } from "@/components/WorkCard";
import { Jsonld } from "@/components/Jsonld";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, graph, serviceSchema } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return buildMetadata({
    title: service.title,
    description: service.description,
    path: `/${service.slug}`,
    keywords: service.keywords,
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = service.related
    .map((s) => getService(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const crumbs = [
    { name: "Главная", url: "/" },
    { name: service.nav, url: `/${service.slug}` },
  ];

  const works = WORKS.slice(0, 3);

  return (
    <>
      <Jsonld
        data={graph(
          serviceSchema({
            name: service.h1,
            description: service.description,
            url: `/${service.slug}`,
          }),
          faqSchema(service.faq),
          breadcrumbSchema(crumbs)
        )}
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-brand-800 pt-[110px] pb-16 text-white sm:pt-[140px] sm:pb-24">
        <Waves />
        <div className="frame-line pointer-events-none absolute inset-x-5 top-6 bottom-0 hidden lg:block" aria-hidden="true" />
        <Container className="relative">
          <Breadcrumbs items={crumbs} light />
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div className="rise">
              <span className="eyebrow text-brand-300">{service.eyebrow}</span>
              <h1 className="display mt-4 text-[clamp(2.2rem,1.2rem+4.2vw,4.25rem)] text-white">
                {service.h1}
              </h1>
              <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-brand-100 sm:text-[1.125rem]">
                {service.lead}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="#zayavka"
                  className="shine rounded-full bg-white px-7 py-4 display text-[15px] text-brand-900 transition-transform duration-300 hover:scale-[1.03]"
                >
                  Рассчитать стоимость
                </Link>
                <Link
                  href="/portfolio"
                  className="rounded-full border border-white/40 px-7 py-4 display text-[15px] text-white transition-colors hover:border-white hover:bg-white/10"
                >
                  Портфолио
                </Link>
              </div>
            </div>

            <dl className="rise grid grid-cols-2 gap-5"
              style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
            >
              {[
                { k: "Стоимость", v: service.priceFrom },
                { k: "Срок", v: service.term },
                { k: "Гарантия", v: "12 месяцев" },
                { k: "SEO-подготовка", v: "Входит" },
              ].map((row) => (
                <div key={row.k} className="rounded-2xl border border-white/20 bg-white/8 p-5 backdrop-blur-sm">
                  <dt className="text-[12.5px] text-brand-200">{row.k}</dt>
                  <dd className="display mt-2 text-[1.05rem] leading-snug text-white">{row.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* ИНТРО */}
      <section className="py-18 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_0.55fr]">
            <div data-reveal className="prose-ru max-w-2xl">
              {service.intro.map((p, i) => (
                <p key={i} className={i === 0 ? "text-[1.15rem] leading-relaxed text-ink" : ""}>
                  {p}
                </p>
              ))}
            </div>

            <aside data-reveal style={{ "--reveal-delay": "100ms" } as React.CSSProperties}>
              <div className="sticky top-24 rounded-[26px] border border-line bg-sand p-7">
                <p className="eyebrow text-brand-600">Кому подходит</p>
                <ul className="mt-5 grid gap-5">
                  {service.audience.map((a) => (
                    <li key={a.title}>
                      <p className="display text-[15px] text-ink">{a.title}</p>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{a.text}</p>
                    </li>
                  ))}
                </ul>
                <Link
                  href="#zayavka"
                  className="mt-7 block rounded-full bg-brand-800 px-5 py-3.5 text-center display text-[14px] text-white transition-colors hover:bg-brand-700"
                >
                  Обсудить проект
                </Link>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* ЧТО ВХОДИТ */}
      <section className="bg-sand py-20 sm:py-28">
        <Container>
          <SectionHead index="01" eyebrow="Состав работ" title="Что входит в услугу" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.includes.map((item, i) => (
              <div
                key={item.title}
                data-reveal
                style={{ "--reveal-delay": `${(i % 4) * 70}ms` } as React.CSSProperties}
                className="lift rounded-[24px] border border-line bg-white p-6"
              >
                <span className="display block text-[13px] text-brand-300">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="display mt-3 text-[1.05rem] leading-snug text-ink">{item.title}</h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ТАРИФЫ */}
      {service.tiers && (
        <section className="py-20 sm:py-28">
          <Container>
            <SectionHead
              index="02"
              eyebrow="Стоимость"
              title="Форматы и цены"
              text="Итоговая цена фиксируется в договоре после согласования структуры и не меняется в процессе работы."
            />
            <div className="grid gap-5 lg:grid-cols-3">
              {service.tiers.map((tier, i) => (
                <div
                  key={tier.name}
                  data-reveal
                  style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
                  className={`lift relative flex flex-col rounded-[28px] border p-8 ${
                    tier.highlight
                      ? "border-brand-800 bg-brand-800 text-white"
                      : "border-line bg-white"
                  }`}
                >
                  {tier.highlight && (
                    <span className="absolute right-7 top-7 rounded-full bg-white px-3 py-1 text-[11.5px] font-semibold text-brand-800">
                      Популярное
                    </span>
                  )}
                  <h3 className={`display text-[1.35rem] ${tier.highlight ? "text-white" : "text-ink"}`}>
                    {tier.name}
                  </h3>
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
                      tier.highlight
                        ? "bg-white text-brand-900 hover:bg-brand-100"
                        : "bg-brand-800 text-white hover:bg-brand-700"
                    }`}
                  >
                    Выбрать
                  </Link>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* ПОРТФОЛИО */}
      <section className={service.tiers ? "bg-sand py-20 sm:py-28" : "py-20 sm:py-28"}>
        <Container>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <SectionHead index={service.tiers ? "03" : "02"} eyebrow="Примеры" title="Похожие проекты" />
            <Link
              href="/portfolio"
              data-reveal
              className="mb-12 shrink-0 rounded-full border border-line px-6 py-3 display text-[14px] text-ink transition-colors hover:border-brand-800 hover:bg-brand-800 hover:text-white"
            >
              Все проекты →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {works.map((w) => (
              <WorkCard key={w.slug} work={w} />
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className={service.tiers ? "py-20 sm:py-28" : "bg-sand py-20 sm:py-28"}>
        <Container>
          <SectionHead
            index={service.tiers ? "04" : "03"}
            eyebrow="FAQ"
            title="Частые вопросы"
            align="center"
          />
          <div className="mx-auto max-w-3xl">
            <Faq items={service.faq} />
          </div>
        </Container>
      </section>

      {/* СВЯЗАННЫЕ УСЛУГИ */}
      <section className={service.tiers ? "bg-sand py-16" : "py-16"}>
        <Container>
          <p data-reveal className="eyebrow mb-6 text-brand-600">Смотрите также</p>
          <div className="grid gap-4 sm:grid-cols-3">
            {related.map((r, i) => (
              <Link
                key={r.slug}
                href={`/${r.slug}`}
                data-reveal
                style={{ "--reveal-delay": `${i * 70}ms` } as React.CSSProperties}
                className="lift group rounded-[22px] border border-line bg-white p-6"
              >
                <h3 className="display text-[1.05rem] text-ink transition-colors group-hover:text-brand-800">
                  {r.nav}
                </h3>
                <p className="mt-2 text-[13.5px] text-muted">{r.priceFrom}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <Cta source={service.h1} />
    </>
  );
}
