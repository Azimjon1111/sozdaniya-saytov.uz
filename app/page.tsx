import Link from "next/link";
import type { Metadata } from "next";
import { SITE } from "@/content/site";
import { SERVICES } from "@/content/services";
import { WORKS } from "@/content/portfolio";
import { ARTICLES } from "@/content/blog";
import { Container, SectionHead } from "@/components/Section";
import { Waves } from "@/components/Waves";
import { Counter } from "@/components/Counter";
import { WorkCard } from "@/components/WorkCard";
import { Faq } from "@/components/Faq";
import { Cta } from "@/components/Cta";
import { Jsonld } from "@/components/Jsonld";
import { buildMetadata } from "@/lib/seo";
import { faqSchema, graph, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "Создание сайтов в Узбекистане — разработка под ключ от 4 млн сум | Innosoft",
  description:
    "Создание сайтов в Узбекистане: лендинги, корпоративные сайты, интернет-магазины под ключ. React и Next.js, SEO-подготовка, срок 7–30 дней, гарантия 12 месяцев. 150+ проектов.",
  path: "/",
  keywords: [
    "создание сайтов",
    "создание сайта",
    "создание сайтов Узбекистан",
    "заказать сайт",
    "разработка сайтов Ташкент",
    "создание сайта под ключ",
  ],
});

const STAGES = [
  { n: "01", title: "Анализ бизнеса", text: "Изучаем нишу, конкурентов и поисковые запросы. Понимаем, кто ваш клиент и что мешает ему оставить заявку.", term: "1–3 дня" },
  { n: "02", title: "Техническое задание", text: "Фиксируем структуру, функции, интеграции и критерии приёмки. ТЗ — приложение к договору.", term: "2–4 дня" },
  { n: "03", title: "UI/UX дизайн", text: "Прототип структуры, затем индивидуальные макеты для десктопа и мобильных. Без шаблонов.", term: "4–10 дней" },
  { n: "04", title: "Разработка", text: "React и Next.js: быстрая загрузка, серверный рендеринг, админ-панель и интеграции.", term: "5–25 дней" },
  { n: "05", title: "SEO-настройка", text: "Мета-теги, микроразметка, семантическая вёрстка, sitemap, Core Web Vitals в зелёной зоне.", term: "2–4 дня" },
  { n: "06", title: "Тестирование", text: "Браузеры, реальные устройства, формы, оплата, нагрузка. Проверяем всё, что может сломаться.", term: "2–5 дней" },
  { n: "07", title: "Запуск", text: "Перенос на ваш хостинг, домен, SSL, аналитика, Search Console, отправка на индексацию.", term: "1 день" },
  { n: "08", title: "Поддержка", text: "Мониторинг, резервные копии, обновления безопасности и доработки по данным аналитики.", term: "постоянно" },
];

const FAQ = [
  { q: "Сколько стоит создание сайта?", a: "От 4 млн сум. Лендинг — от 4 млн, корпоративный сайт — от 9 млн, интернет-магазин — от 18 млн сум. Точная цена фиксируется в договоре после согласования структуры и не меняется в процессе работы." },
  { q: "Сколько времени занимает разработка?", a: "7–30 дней в зависимости от объёма проекта. Лендинг — 7–14 дней, корпоративный сайт — 14–25 дней, интернет-магазин — от 25 дней. Чаще всего срок зависит от скорости предоставления контента." },
  { q: "Будет ли сайт SEO-оптимизирован?", a: "Да, базовая техническая SEO-подготовка входит в разработку: структура под семантику, уникальные мета-теги, микроразметка Schema.org, sitemap.xml, robots.txt, скорость и Core Web Vitals, подключение Google Search Console." },
  { q: "Будет ли мобильная версия?", a: "Да. Мобильная версия прорабатывается отдельно, а не масштабируется с десктопа. Больше 70% посетителей в Узбекистане заходят с телефона, поэтому это обязательная часть работы." },
  { q: "Есть ли гарантия?", a: "Да, 12 месяцев. В течение гарантийного срока все технические ошибки по нашей вине исправляются бесплатно." },
  { q: "Кому принадлежит сайт после сдачи?", a: "Вам. Домен, хостинг, исходный код и все доступы оформляются на вашу компанию. Мы не удерживаем проект и не привязываем вас к себе." },
  { q: "Работаете ли вы по всему Узбекистану?", a: "Да. Помимо Ташкента работаем с Самаркандом, Бухарой, Наманганом, Андижаном, Ферганой и другими регионами. Процесс полностью выстроен удалённо." },
];

const STACK = ["React", "Next.js", "TypeScript", "Node.js", "NestJS", "PostgreSQL", "MongoDB", "Tailwind CSS", "React Native", "Redis"];

export default function HomePage() {
  const featured = WORKS.slice(0, 6);

  return (
    <>
      <Jsonld
        data={graph(
          serviceSchema({
            name: "Создание сайтов в Узбекистане",
            description:
              "Разработка сайтов под ключ: лендинги, корпоративные сайты, интернет-магазины и CRM-системы на React и Next.js с технической SEO-подготовкой.",
            url: "/",
          }),
          faqSchema(FAQ)
        )}
      />

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-brand-800 pt-[120px] pb-20 text-white sm:pt-[150px] sm:pb-28">
        <Waves />
        <div className="frame-line pointer-events-none absolute inset-x-5 top-6 bottom-0 hidden lg:block" aria-hidden="true" />

        <Container className="relative">
          <div className="grid items-end gap-14 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="rise mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-300 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-300" />
                </span>
                <span className="text-[13px] font-medium text-brand-100">
                  Работаем по всему Узбекистану · 150+ проектов
                </span>
              </div>

              <h1 className="rise display text-[clamp(2.5rem,1.2rem+5.4vw,5.25rem)] text-white"
                style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
              >
                Создание
                <br />
                <span className="text-brand-300">сайтов</span> в Узбекистане
              </h1>

              <p className="rise mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-brand-100 sm:text-[1.15rem]"
                style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
              >
                Разрабатываем сайты, которые приводят клиентов: продуманная структура,
                индивидуальный дизайн, скорость и SEO-подготовка с первого дня.
                Полный цикл — от анализа бизнеса до запуска и поддержки.
              </p>

              <div className="rise mt-9 flex flex-wrap items-center gap-3"
                style={{ "--reveal-delay": "240ms" } as React.CSSProperties}
              >
                <Link
                  href="#zayavka"
                  className="shine rounded-full bg-white px-7 py-4 display text-[15px] text-brand-900 transition-transform duration-300 hover:scale-[1.03]"
                >
                  Получить расчёт
                </Link>
                <Link
                  href="/portfolio"
                  className="rounded-full border border-white/40 px-7 py-4 display text-[15px] text-white transition-colors duration-300 hover:border-white hover:bg-white/10"
                >
                  Смотреть портфолио
                </Link>
              </div>

              <dl className="rise mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/20 pt-8"
                style={{ "--reveal-delay": "320ms" } as React.CSSProperties}
              >
                {[
                  { v: SITE.stats.projects, s: "+", l: "проектов" },
                  { v: SITE.stats.developers, s: "+", l: "разработчиков" },
                  { v: SITE.stats.warranty, s: " мес", l: "гарантии" },
                ].map((st) => (
                  <div key={st.l}>
                    <dt className="sr-only">{st.l}</dt>
                    <dd>
                      <span className="display block text-[2rem] leading-none text-white sm:text-[2.5rem]">
                        <Counter to={st.v} suffix={st.s} />
                      </span>
                      <span className="mt-2 block text-[13px] text-brand-200">{st.l}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Арка из макета */}
            <div className="rise relative hidden lg:block"
              style={{ "--reveal-delay": "200ms" } as React.CSSProperties}
            >
              <div className="arch relative ml-auto aspect-[3/4.2] w-full max-w-[340px] border border-white/25 bg-gradient-to-b from-white/18 to-white/5 backdrop-blur-sm">
                <div className="ripples opacity-40" />
                <div className="relative flex h-full flex-col justify-between px-7 pb-7 pt-16">
                  <div className="text-center">
                    <p className="eyebrow text-brand-300">Стоимость</p>
                    <p className="display mt-2.5 text-[2.5rem] leading-none text-white">
                      от 4 <span className="text-brand-300">млн</span>
                    </p>
                    <p className="mt-1.5 text-[13px] text-brand-200">сум за проект</p>
                  </div>
                  <div className="space-y-4">
                    {[
                      { k: "Срок разработки", v: "7–30 дней" },
                      { k: "Гарантия", v: "12 месяцев" },
                      { k: "Мобильная версия", v: "Входит" },
                      { k: "SEO-подготовка", v: "Входит" },
                    ].map((row) => (
                      <div key={row.k} className="flex items-baseline justify-between border-b border-white/15 pb-2.5">
                        <span className="text-[13px] text-brand-200">{row.k}</span>
                        <span className="text-[14px] font-semibold text-white">{row.v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= Бегущая строка стека ================= */}
      <section className="border-y border-line bg-sand py-5" aria-label="Технологический стек">
        <div className="overflow-hidden">
          <div className="marquee gap-10">
            {[...STACK, ...STACK].map((t, i) => (
              <span key={i} className="display shrink-0 text-[15px] tracking-tight text-muted">
                {t}
                <span className="ml-10 text-brand-300">◆</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ================= УСЛУГИ ================= */}
      <section id="uslugi" className="py-20 sm:py-28">
        <Container>
          <SectionHead
            index="01"
            eyebrow="Услуги"
            title="Что мы разрабатываем"
            text="Десять направлений — от лендинга за две недели до собственной CRM-системы. Каждая услуга со своей страницей, ценой и сроком."
          />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Link
                key={s.slug}
                href={`/${s.slug}`}
                data-reveal
                style={{ "--reveal-delay": `${(i % 3) * 70}ms` } as React.CSSProperties}
                className="lift group relative flex flex-col overflow-hidden rounded-[26px] border border-line bg-white p-7"
              >
                <span className="display absolute right-6 top-6 text-[13px] text-brand-200 transition-colors group-hover:text-brand-400">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="eyebrow text-brand-600">{s.eyebrow}</span>
                <h3 className="display mt-3 text-[1.35rem] leading-tight text-ink">{s.nav}</h3>
                <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-muted">{s.lead}</p>
                <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                  <span className="text-[14px] font-semibold text-brand-800">{s.priceFrom}</span>
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-50 text-brand-800 transition-all duration-400 group-hover:bg-brand-800 group-hover:text-white">
                    <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                      <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* ================= ЭТАПЫ ================= */}
      <section id="etapy" className="relative overflow-hidden bg-brand-950 py-20 text-white sm:py-28">
        <Waves className="opacity-60" />
        <Container className="relative">
          <SectionHead
            index="02"
            eyebrow="Процесс"
            title="Этапы разработки"
            text="Восемь этапов, каждый с понятным результатом. Вы участвуете в трёх точках: утверждение структуры, утверждение дизайна и приёмка."
            light
          />

          <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {STAGES.map((st, i) => (
              <div
                key={st.n}
                data-reveal
                style={{ "--reveal-delay": `${(i % 4) * 80}ms` } as React.CSSProperties}
                className="group relative border-t border-white/20 pt-6 transition-colors duration-500 hover:border-brand-300"
              >
                <span className="display block text-[2.5rem] leading-none text-white/25 transition-colors duration-500 group-hover:text-brand-300">
                  {st.n}
                </span>
                <h3 className="display mt-4 text-[1.15rem] text-white">{st.title}</h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-brand-200">{st.text}</p>
                <span className="mt-4 inline-block rounded-full bg-white/10 px-3 py-1 text-[12px] text-brand-100">
                  {st.term}
                </span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ================= ПОРТФОЛИО ================= */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6 sm:mb-16">
            <SectionHead
              index="03"
              eyebrow="Портфолио"
              title="Проекты, которые уже работают"
              text="Более 150 реализованных проектов: сайты, интернет-магазины, внутренние системы и мобильные приложения."
            />
            <Link
              href="/portfolio"
              data-reveal
              className="mb-12 shrink-0 rounded-full border border-line px-6 py-3 display text-[14px] text-ink transition-colors hover:border-brand-800 hover:bg-brand-800 hover:text-white sm:mb-16"
            >
              Все проекты →
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((w, i) => (
              <WorkCard key={w.slug} work={w} priority={i < 3} />
            ))}
          </div>
        </Container>
      </section>

      {/* ================= ДОВЕРИЕ ================= */}
      <section className="relative overflow-hidden bg-brand-800 py-20 text-white sm:py-24">
        <Waves />
        <Container className="relative">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div data-reveal>
              <span className="eyebrow text-brand-300">Почему мы</span>
              <h2 className="h-section mt-4 text-white">Команда, а не фрилансер</h2>
              <p className="mt-5 max-w-md text-[1.0625rem] leading-relaxed text-brand-100">
                Дизайнеры, разработчики, SEO-специалист и менеджер проекта — внутри одной
                компании. Договор, фиксированные сроки и гарантия 12 месяцев.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {[
                { v: SITE.stats.projects, s: "+", t: "реализованных проектов", d: "Сайты, магазины, CRM и мобильные приложения" },
                { v: SITE.stats.developers, s: "+", t: "разработчиков в команде", d: "Frontend, backend, мобильная разработка и дизайн" },
                { v: SITE.stats.years, s: " лет", t: "на рынке Узбекистана", d: `Работаем с ${SITE.founded} года по договору и с гарантией` },
                { v: SITE.stats.warranty, s: " мес", t: "гарантии на разработку", d: "Технические ошибки по нашей вине — бесплатно" },
              ].map((c, i) => (
                <div
                  key={c.t}
                  data-reveal
                  style={{ "--reveal-delay": `${i * 70}ms` } as React.CSSProperties}
                  className="arch-br border border-white/20 bg-white/8 p-6 backdrop-blur-sm"
                >
                  <span className="display block text-[2.5rem] leading-none text-white">
                    <Counter to={c.v} suffix={c.s} />
                  </span>
                  <p className="mt-3 text-[14px] font-semibold text-white">{c.t}</p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-brand-200">{c.d}</p>
                </div>
              ))}
            </div>
          </div>

          <div data-reveal className="mt-14 flex flex-wrap gap-2 border-t border-white/20 pt-8">
            <span className="mr-2 text-[13px] text-brand-200">Современный стек:</span>
            {["React", "Next.js", "Node.js", "NestJS", "TypeScript", "PostgreSQL"].map((t) => (
              <span key={t} className="rounded-full border border-white/25 px-3.5 py-1.5 text-[13px] text-brand-100">
                {t}
              </span>
            ))}
          </div>
        </Container>
      </section>

      {/* ================= БЛОГ ================= */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6 sm:mb-16">
            <SectionHead
              index="04"
              eyebrow="Блог"
              title="Разбираем создание сайтов"
              text="Цены, этапы, выбор платформы и подрядчика — материалы, которые помогают принять решение до подписания договора."
            />
            <Link
              href="/blog"
              data-reveal
              className="mb-12 shrink-0 rounded-full border border-line px-6 py-3 display text-[14px] text-ink transition-colors hover:border-brand-800 hover:bg-brand-800 hover:text-white sm:mb-16"
            >
              Все статьи →
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ARTICLES.slice(0, 6).map((a, i) => (
              <Link
                key={a.slug}
                href={`/blog/${a.slug}`}
                data-reveal
                style={{ "--reveal-delay": `${(i % 3) * 70}ms` } as React.CSSProperties}
                className="lift group flex flex-col rounded-[26px] border border-line bg-white p-7"
              >
                <div className="mb-4 flex items-center gap-3 text-[12px]">
                  <span className="rounded-full bg-brand-50 px-3 py-1 font-semibold text-brand-700">
                    {a.category}
                  </span>
                  <span className="text-muted">{a.readMinutes} мин</span>
                </div>
                <h3 className="display text-[1.2rem] leading-snug text-ink transition-colors group-hover:text-brand-800">
                  {a.h1}
                </h3>
                <p className="mt-3 flex-1 text-[14px] leading-relaxed text-muted">{a.excerpt}</p>
                <span className="mt-5 text-[13.5px] font-semibold text-brand-700">Читать →</span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* ================= FAQ ================= */}
      <section className="bg-sand py-20 sm:py-28">
        <Container>
          <SectionHead index="05" eyebrow="FAQ" title="Частые вопросы" align="center" />
          <div className="mx-auto max-w-3xl">
            <Faq items={FAQ} />
          </div>
        </Container>
      </section>

      <Cta source="Главная страница" />
    </>
  );
}
