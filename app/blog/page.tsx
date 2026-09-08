import Link from "next/link";
import type { Metadata } from "next";
import { ARTICLES } from "@/content/blog";
import { Container } from "@/components/Section";
import { Waves } from "@/components/Waves";
import { Cta } from "@/components/Cta";
import { Jsonld } from "@/components/Jsonld";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { SITE } from "@/content/site";

export const metadata: Metadata = buildMetadata({
  title: "Блог о создании сайтов — цены, этапы, SEO и выбор подрядчика | Innosoft",
  description:
    "Материалы о создании сайтов в Узбекистане: сколько стоит сайт, этапы разработки, выбор между лендингом и корпоративным сайтом, SEO и типичные ошибки.",
  path: "/blog",
  keywords: ["создание сайтов", "разработка сайта", "блог о сайтах", "SEO сайта"],
});

const crumbs = [
  { name: "Главная", url: "/" },
  { name: "Блог", url: "/blog" },
];

export default function BlogPage() {
  const [lead, ...rest] = ARTICLES;

  return (
    <>
      <Jsonld
        data={graph(breadcrumbSchema(crumbs), {
          "@type": "Blog",
          name: "Блог о создании сайтов",
          url: `${SITE.url}/blog`,
          inLanguage: "ru-UZ",
          blogPost: ARTICLES.map((a) => ({
            "@type": "BlogPosting",
            headline: a.h1,
            url: `${SITE.url}/blog/${a.slug}`,
            datePublished: a.date,
            dateModified: a.updated ?? a.date,
          })),
        })}
      />

      <section className="relative overflow-hidden bg-brand-800 pt-[110px] pb-16 text-white sm:pt-[140px] sm:pb-20">
        <Waves />
        <Container className="relative">
          <Breadcrumbs items={crumbs} light />
          <div className="rise max-w-2xl">
            <span className="eyebrow text-brand-300">Блог</span>
            <h1 className="display mt-4 text-[clamp(2.2rem,1.2rem+4vw,4rem)] text-white">
              О создании сайтов —<br />без маркетингового тумана
            </h1>
            <p className="mt-6 text-[1.0625rem] leading-relaxed text-brand-100">
              Цены, сроки, этапы, выбор платформы и подрядчика. Материалы, которые помогают
              принять решение до подписания договора.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          {/* Главный материал */}
          <Link
            href={`/blog/${lead.slug}`}
            data-reveal
            className="lift group mb-6 grid overflow-hidden rounded-[30px] border border-line bg-white lg:grid-cols-[1.15fr_0.85fr]"
          >
            <div className="p-8 sm:p-11">
              <div className="mb-5 flex flex-wrap items-center gap-3 text-[12.5px]">
                <span className="rounded-full bg-brand-800 px-3 py-1 font-semibold text-white">
                  Читают чаще всего
                </span>
                <span className="text-muted">{lead.category}</span>
                <span className="text-muted">· {lead.readMinutes} мин</span>
              </div>
              <h2 className="display text-[clamp(1.5rem,1.1rem+1.6vw,2.25rem)] leading-tight text-ink transition-colors group-hover:text-brand-800">
                {lead.h1}
              </h2>
              <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-muted">{lead.excerpt}</p>
              <span className="mt-7 inline-block rounded-full bg-brand-50 px-5 py-2.5 display text-[14px] text-brand-800">
                Читать статью →
              </span>
            </div>
            <div className="relative hidden overflow-hidden bg-brand-800 lg:block">
              <Waves />
              <div className="relative flex h-full items-end p-11">
                <p className="display text-[clamp(3rem,6vw,5rem)] leading-none text-white/25">
                  01
                </p>
              </div>
            </div>
          </Link>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((a, i) => (
              <Link
                key={a.slug}
                href={`/blog/${a.slug}`}
                data-reveal
                style={{ "--reveal-delay": `${(i % 3) * 70}ms` } as React.CSSProperties}
                className="lift group flex flex-col rounded-[26px] border border-line bg-white p-7"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-full bg-brand-50 px-3 py-1 text-[12px] font-semibold text-brand-700">
                    {a.category}
                  </span>
                  <span className="display text-[13px] text-brand-200">
                    {String(i + 2).padStart(2, "0")}
                  </span>
                </div>
                <h2 className="display text-[1.2rem] leading-snug text-ink transition-colors group-hover:text-brand-800">
                  {a.h1}
                </h2>
                <p className="mt-3 flex-1 text-[14px] leading-relaxed text-muted">{a.excerpt}</p>
                <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-[13px]">
                  <span className="font-semibold text-brand-700">Читать →</span>
                  <span className="text-muted">{a.readMinutes} мин</span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <Cta source="Блог" />
    </>
  );
}
