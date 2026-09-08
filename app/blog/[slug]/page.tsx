import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ARTICLES, getArticle, relatedArticles, tableOfContents } from "@/content/blog";
import { SERVICES } from "@/content/services";
import { Container } from "@/components/Section";
import { Waves } from "@/components/Waves";
import { Faq } from "@/components/Faq";
import { Cta } from "@/components/Cta";
import { Jsonld } from "@/components/Jsonld";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { articleSchema, breadcrumbSchema, faqSchema, graph } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return buildMetadata({
    title: article.title,
    description: article.description,
    path: `/blog/${article.slug}`,
    keywords: article.keywords,
    type: "article",
    publishedTime: article.date,
    modifiedTime: article.updated ?? article.date,
  });
}

const DATE_FMT = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const toc = tableOfContents(article.body);
  const related = relatedArticles(slug);
  const crumbs = [
    { name: "Главная", url: "/" },
    { name: "Блог", url: "/blog" },
    { name: article.h1, url: `/blog/${article.slug}` },
  ];

  return (
    <>
      <Jsonld
        data={graph(
          articleSchema({
            headline: article.h1,
            description: article.description,
            url: `/blog/${article.slug}`,
            datePublished: article.date,
            dateModified: article.updated,
            keywords: article.keywords,
          }),
          breadcrumbSchema(crumbs),
          ...(article.faq ? [faqSchema(article.faq)] : [])
        )}
      />

      <section className="relative overflow-hidden bg-brand-800 pt-[110px] pb-14 text-white sm:pt-[140px] sm:pb-20">
        <Waves />
        <Container className="relative">
          <Breadcrumbs items={crumbs.slice(0, 2)} light />
          <div className="rise max-w-3xl">
            <div className="mb-5 flex flex-wrap items-center gap-3 text-[13px]">
              <span className="rounded-full bg-white/15 px-3.5 py-1.5 font-medium text-white">
                {article.category}
              </span>
              <span className="text-brand-200">{article.readMinutes} мин чтения</span>
              <span className="text-brand-200">
                Обновлено {DATE_FMT.format(new Date(article.updated ?? article.date))}
              </span>
            </div>
            <h1 className="display text-[clamp(2rem,1.2rem+3.4vw,3.5rem)] text-white">
              {article.h1}
            </h1>
            <p className="mt-6 text-[1.0625rem] leading-relaxed text-brand-100">
              {article.excerpt}
            </p>
          </div>
        </Container>
      </section>

      <article className="py-14 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_290px]">
            <div>
              <div
                className="prose-ru max-w-[68ch]"
                dangerouslySetInnerHTML={{ __html: article.body }}
              />

              {article.faq && (
                <section className="mt-16">
                  <h2 className="h-section mb-8 text-ink">Частые вопросы</h2>
                  <Faq items={article.faq} />
                </section>
              )}

              <div className="mt-14 rounded-[26px] border border-line bg-sand p-7 sm:p-9">
                <p className="eyebrow text-brand-600">Нужен сайт?</p>
                <p className="display mt-3 text-[1.4rem] leading-snug text-ink">
                  Посчитаем стоимость и сроки вашего проекта за 15 минут
                </p>
                <p className="mt-3 text-[15px] text-muted">
                  Бесплатно, без обязательств и навязчивых звонков.
                </p>
                <Link
                  href="/#zayavka"
                  className="mt-6 inline-block rounded-full bg-brand-800 px-6 py-3.5 display text-[14px] text-white transition-colors hover:bg-brand-700"
                >
                  Получить расчёт
                </Link>
              </div>
            </div>

            <aside className="hidden lg:block">
              <div className="sticky top-24 grid gap-6">
                {toc.length > 0 && (
                  <nav aria-label="Содержание" className="rounded-[22px] border border-line p-6">
                    <p className="eyebrow mb-4 text-brand-600">Содержание</p>
                    <ol className="grid gap-2.5">
                      {toc.map((t, i) => (
                        <li key={t.id} className="flex gap-2.5">
                          <span className="display shrink-0 text-[12px] leading-6 text-brand-300">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <a
                            href={`#${t.id}`}
                            className="text-[14px] leading-6 text-muted transition-colors hover:text-brand-800"
                          >
                            {t.title}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                )}

                <div className="rounded-[22px] border border-line bg-sand p-6">
                  <p className="eyebrow mb-4 text-brand-600">Услуги</p>
                  <ul className="grid gap-2">
                    {SERVICES.slice(0, 5).map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/${s.slug}`}
                          className="flex items-baseline justify-between gap-3 text-[14px] text-ink transition-colors hover:text-brand-800"
                        >
                          <span>{s.nav}</span>
                          <span className="shrink-0 text-[12px] text-muted">{s.priceFrom}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </article>

      <section className="bg-sand py-16 sm:py-20">
        <Container>
          <p data-reveal className="eyebrow mb-7 text-brand-600">Читайте также</p>
          <div className="grid gap-5 md:grid-cols-3">
            {related.map((a, i) => (
              <Link
                key={a.slug}
                href={`/blog/${a.slug}`}
                data-reveal
                style={{ "--reveal-delay": `${i * 70}ms` } as React.CSSProperties}
                className="lift group flex flex-col rounded-[24px] border border-line bg-white p-6"
              >
                <span className="text-[12px] font-semibold text-brand-600">{a.category}</span>
                <h3 className="display mt-3 text-[1.05rem] leading-snug text-ink transition-colors group-hover:text-brand-800">
                  {a.h1}
                </h3>
                <p className="mt-2.5 flex-1 text-[13.5px] leading-relaxed text-muted">{a.excerpt}</p>
                <span className="mt-4 text-[13px] font-semibold text-brand-700">Читать →</span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <Cta source={`Статья: ${article.h1}`} />
    </>
  );
}
