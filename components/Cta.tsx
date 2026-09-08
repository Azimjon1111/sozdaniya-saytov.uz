import Link from "next/link";
import { SITE } from "@/content/site";
import { Container } from "./Section";
import { Waves } from "./Waves";
import { LeadForm } from "./LeadForm";

export function Cta({ source = "cta" }: { source?: string }) {
  return (
    <section id="zayavka" className="relative overflow-hidden bg-brand-800 py-20 sm:py-28">
      <Waves />
      <div
        className="frame-line pointer-events-none absolute inset-x-6 inset-y-8 hidden lg:block"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
          <div data-reveal>
            <span className="eyebrow text-brand-300">Финальный шаг</span>
            <h2 className="display mt-5 text-white text-[clamp(2.25rem,1.4rem+3.6vw,4rem)]">
              Готовы заказать
              <br />
              сайт?
            </h2>
            <p className="mt-6 max-w-md text-[1.0625rem] leading-relaxed text-brand-100">
              Получите бесплатную консультацию и расчёт стоимости вашего проекта за 15 минут.
              Без обязательств и навязчивых звонков.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href={`tel:${SITE.phoneHref}`}
                className="display text-2xl text-white transition-colors hover:text-brand-300"
              >
                {SITE.phone}
              </a>
              <Link
                href="/kontakty"
                className="underline-grow text-[15px] font-medium text-brand-100"
              >
                Все контакты →
              </Link>
            </div>

            <ul className="mt-9 grid gap-2.5 text-[14.5px] text-brand-100">
              {[
                "Ответим в течение рабочего дня",
                "Посчитаем стоимость и сроки бесплатно",
                "Покажем похожие проекты из портфолио",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-300" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
            <LeadForm source={source} />
          </div>
        </div>
      </Container>
    </section>
  );
}
