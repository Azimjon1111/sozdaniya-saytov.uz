import Link from "next/link";
import { SITE } from "@/content/site";
import { SERVICES } from "@/content/services";
import { ARTICLES } from "@/content/blog";
import { Container } from "./Section";
import { Waves } from "./Waves";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-brand-950 text-white">
      <Waves className="opacity-40" />

      <Container className="relative py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="display text-2xl leading-tight text-white">
              sozdaniya<span className="text-brand-400">-saytov</span>
              <span className="text-brand-300">.uz</span>
            </Link>
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-brand-200">
              Создаём сайты, которые приводят клиентов: от лендинга за две недели до
              интернет-магазина и CRM.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {SITE.social.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/25 px-4 py-1.5 text-[13px] text-brand-100 transition-colors hover:border-white hover:text-white"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Услуги">
            <p className="eyebrow mb-4 text-brand-400">Услуги</p>
            <ul className="grid gap-2.5">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/${s.slug}`}
                    className="text-[14px] text-brand-100 transition-colors hover:text-white"
                  >
                    {s.nav}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Блог">
            <p className="eyebrow mb-4 text-brand-400">Читать</p>
            <ul className="grid gap-2.5">
              {ARTICLES.slice(0, 6).map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/blog/${a.slug}`}
                    className="text-[14px] text-brand-100 transition-colors hover:text-white"
                  >
                    {a.h1}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/blog" className="text-[14px] font-semibold text-white underline-grow">
                  Все статьи →
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <p className="eyebrow mb-4 text-brand-400">Контакты</p>
            <ul className="grid gap-3 text-[14px] text-brand-100">
              <li>
                <a href={`tel:${SITE.phoneHref}`} className="text-white transition-colors hover:text-brand-300">
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="transition-colors hover:text-white">
                  {SITE.email}
                </a>
              </li>
              <li>
                <a href={SITE.telegram} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                  Telegram
                </a>
              </li>
              <li>
                <a
                  href={SITE.map}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-200 transition-colors hover:text-white"
                >
                  {SITE.address.street}, {SITE.address.city}
                </a>
              </li>
              <li className="text-brand-200">{SITE.hours.label}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/15 pt-7 text-[13px] text-brand-200 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.domain} — создание сайтов в Узбекистане
          </p>
          <p className="flex items-center gap-1.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-400" />
            Powered by{" "}
            <a
              href={SITE.parentUrl}
              target="_blank"
              rel="noopener"
              className="font-semibold text-white underline-grow"
            >
              Innosoft Systems
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
