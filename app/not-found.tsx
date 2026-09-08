import Link from "next/link";
import { Container } from "@/components/Section";
import { Waves } from "@/components/Waves";
import { SERVICES } from "@/content/services";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-brand-800 pt-[150px] pb-24 text-white">
      <Waves />
      <Container className="relative">
        <p className="display text-[clamp(5rem,18vw,12rem)] leading-none text-white/20">404</p>
        <h1 className="display mt-4 text-[clamp(2rem,1.3rem+3vw,3.5rem)]">Страница не найдена</h1>
        <p className="mt-5 max-w-lg text-[1.0625rem] text-brand-100">
          Возможно, адрес изменился. Начните с главной или выберите нужную услугу.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/" className="rounded-full bg-white px-6 py-3.5 display text-[15px] text-brand-900">
            На главную
          </Link>
          <Link href="/blog" className="rounded-full border border-white/40 px-6 py-3.5 display text-[15px] text-white">
            Читать блог
          </Link>
        </div>
        <div className="mt-12 flex flex-wrap gap-2">
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              href={`/${s.slug}`}
              className="rounded-full border border-white/25 px-4 py-2 text-[13px] text-brand-100 transition-colors hover:border-white hover:text-white"
            >
              {s.nav}
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
