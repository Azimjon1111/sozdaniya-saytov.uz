import type { Metadata } from "next";
import { Container } from "@/components/Section";
import { Waves } from "@/components/Waves";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { Counter } from "@/components/Counter";
import { Cta } from "@/components/Cta";
import { Jsonld } from "@/components/Jsonld";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { SITE } from "@/content/site";
import { WORKS } from "@/content/portfolio";

export const metadata: Metadata = buildMetadata({
  title: "Портфолио — сайты, магазины и системы, которые мы разработали | Innosoft",
  description:
    "Портфолио веб-студии: корпоративные сайты, интернет-магазины, лендинги и внутренние системы для компаний Узбекистана. Более 150 реализованных проектов.",
  path: "/portfolio",
  keywords: ["портфолио сайтов", "примеры сайтов Узбекистан", "разработка сайтов кейсы"],
});

const crumbs = [
  { name: "Главная", url: "/" },
  { name: "Портфолио", url: "/portfolio" },
];

export default function PortfolioPage() {
  return (
    <>
      <Jsonld
        data={graph(breadcrumbSchema(crumbs), {
          "@type": "CollectionPage",
          name: "Портфолио",
          url: `${SITE.url}/portfolio`,
          inLanguage: "ru-UZ",
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: WORKS.length,
            itemListElement: WORKS.map((w, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: w.title,
              ...(w.url ? { url: w.url } : {}),
            })),
          },
        })}
      />

      <section className="relative overflow-hidden bg-brand-800 pt-[110px] pb-16 text-white sm:pt-[140px] sm:pb-20">
        <Waves />
        <Container className="relative">
          <Breadcrumbs items={crumbs} light />
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div className="rise max-w-2xl">
              <span className="eyebrow text-brand-300">Портфолио</span>
              <h1 className="display mt-4 text-[clamp(2.2rem,1.2rem+4vw,4rem)] text-white">
                Проекты, которые работают
              </h1>
              <p className="mt-6 text-[1.0625rem] leading-relaxed text-brand-100">
                Сайты, интернет-магазины, внутренние системы и мобильные приложения для
                компаний Узбекистана. Большинство проектов можно открыть и посмотреть вживую.
              </p>
            </div>
            <dl className="rise grid grid-cols-3 gap-5 lg:grid-cols-1 lg:gap-4">
              {[
                { v: SITE.stats.projects, s: "+", l: "проектов" },
                { v: SITE.stats.years, s: " лет", l: "на рынке" },
                { v: SITE.stats.developers, s: "+", l: "в команде" },
              ].map((st) => (
                <div key={st.l} className="lg:flex lg:items-baseline lg:gap-4">
                  <dt className="sr-only">{st.l}</dt>
                  <dd className="display text-[2rem] leading-none text-white lg:text-[2.25rem]">
                    <Counter to={st.v} suffix={st.s} />
                  </dd>
                  <dd className="mt-2 text-[13px] text-brand-200 lg:mt-0">{st.l}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <PortfolioGrid />
        </Container>
      </section>

      <Cta source="Портфолио" />
    </>
  );
}
