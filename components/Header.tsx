"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SITE } from "@/content/site";
import { SERVICES } from "@/content/services";

const LINKS = [
  { label: "Портфолио", href: "/portfolio" },
  { label: "Цены", href: "/tseny" },
  { label: "Блог", href: "/blog" },
  { label: "Контакты", href: "/kontakty" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Панель мобильного меню белая — шапка над ней тоже должна быть «светлой».
  const solid = scrolled || open;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? "bg-white/92 backdrop-blur-xl border-b border-line shadow-[0_10px_40px_-30px_rgba(8,78,129,0.6)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="flex h-[70px] items-center justify-between gap-6">
          <Link href="/" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
            <span
              className={`relative grid h-9 w-9 place-items-center overflow-hidden rounded-[12px_12px_4px_12px] transition-all duration-500 group-hover:rotate-6 ${
                solid ? "bg-brand-800" : "bg-white"
              }`}
            >
              <span
                className={`display text-[15px] leading-none ${
                  solid ? "text-white" : "text-brand-800"
                }`}
              >
                S
              </span>
            </span>
            <span
              className={`display text-[15px] leading-tight transition-colors duration-500 ${
                solid ? "text-ink" : "text-white"
              }`}
            >
              sozdaniya
              <span className={solid ? "text-brand-600" : "text-brand-300"}>-saytov</span>
              <span className={solid ? "text-muted" : "text-brand-200"}>.uz</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                className={`flex items-center gap-1.5 text-[15px] font-medium transition-colors ${
                  solid ? "text-ink/80 hover:text-brand-700" : "text-white/90 hover:text-white"
                }`}
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((v) => !v)}
              >
                Услуги
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className={`transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`}>
                  <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
              <div
                className={`absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-4 transition-all duration-300 ${
                  servicesOpen
                    ? "pointer-events-auto translate-y-0 opacity-100"
                    : "pointer-events-none translate-y-2 opacity-0"
                }`}
              >
                <div className="grid grid-cols-2 gap-1 rounded-2xl border border-line bg-white p-3 shadow-[0_30px_70px_-40px_rgba(8,78,129,0.55)]">
                  {SERVICES.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/${s.slug}`}
                      className="rounded-xl px-3 py-2.5 transition-colors hover:bg-brand-50"
                      onClick={() => setServicesOpen(false)}
                    >
                      <span className="block text-[14px] font-medium text-ink">{s.nav}</span>
                      <span className="block text-[12px] text-muted">{s.priceFrom}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`underline-grow text-[15px] font-medium transition-colors ${
                  solid ? "text-ink/80 hover:text-brand-700" : "text-white/90 hover:text-white"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${SITE.phoneHref}`}
              className={`hidden text-[15px] font-semibold transition-colors sm:block ${
                solid ? "text-ink hover:text-brand-700" : "text-white hover:text-brand-300"
              }`}
            >
              {SITE.phone}
            </a>
            <Link
              href="/#zayavka"
              className={`shine hidden rounded-full px-5 py-2.5 text-[14px] font-semibold transition-colors md:inline-flex ${
                solid
                  ? "bg-brand-800 text-white hover:bg-brand-700"
                  : "bg-white text-brand-900 hover:bg-brand-100"
              }`}
            >
              Получить расчёт
            </Link>
            <button
              className={`grid h-10 w-10 place-items-center rounded-xl border transition-colors lg:hidden ${
                solid ? "border-line" : "border-white/40"
              }`}
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={open}
            >
              <span className="relative block h-3.5 w-5">
                <span
                  className={`absolute left-0 block h-[2px] w-5 transition-all duration-300 ${
                    solid ? "bg-ink" : "bg-white"
                  } ${open ? "top-1.5 rotate-45" : "top-0"}`}
                />
                <span
                  className={`absolute left-0 top-1.5 block h-[2px] w-5 transition-all duration-300 ${
                    solid ? "bg-ink" : "bg-white"
                  } ${open ? "opacity-0" : "opacity-100"}`}
                />
                <span
                  className={`absolute left-0 block h-[2px] w-5 transition-all duration-300 ${
                    solid ? "bg-ink" : "bg-white"
                  } ${open ? "top-1.5 -rotate-45" : "top-3"}`}
                />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Мобильное меню */}
      <div
        className={`fixed inset-x-0 top-[70px] bottom-0 z-40 overflow-y-auto bg-white transition-all duration-400 lg:hidden ${
          open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"
        }`}
      >
        <div className="px-5 py-6">
          <p className="eyebrow mb-3 text-brand-600">Услуги</p>
          <div className="mb-7 grid gap-1">
            {SERVICES.map((s) => (
              <Link
                key={s.slug}
                href={`/${s.slug}`}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl border border-line px-4 py-3"
              >
                <span className="text-[15px] font-medium text-ink">{s.nav}</span>
                <span className="text-[12px] text-muted">{s.priceFrom}</span>
              </Link>
            ))}
          </div>
          <div className="grid gap-1">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="display border-b border-line py-3 text-2xl text-ink"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="mt-7 grid gap-3">
            <a
              href={`tel:${SITE.phoneHref}`}
              className="rounded-full border border-brand-800 px-5 py-3 text-center font-semibold text-brand-800"
            >
              {SITE.phone}
            </a>
            <Link
              href="/#zayavka"
              onClick={() => setOpen(false)}
              className="rounded-full bg-brand-800 px-5 py-3 text-center font-semibold text-white"
            >
              Получить расчёт
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
