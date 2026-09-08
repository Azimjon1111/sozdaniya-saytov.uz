"use client";

import { useEffect } from "react";

/**
 * Один общий IntersectionObserver на всю страницу — вешает .is-visible
 * на любой элемент с [data-reveal]. Дешевле, чем обёртка на каждый блок.
 */
export function RevealProvider() {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)");
    if (!nodes.length) return;

    if (typeof IntersectionObserver === "undefined") {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    nodes.forEach((n) => io.observe(n));

    // Страховка: если наблюдатель по какой-то причине не сработал
    // (нулевой вьюпорт, фоновая вкладка) — показываем контент принудительно.
    const failsafe = window.setTimeout(() => {
      document
        .querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)")
        .forEach((n) => {
          const r = n.getBoundingClientRect();
          if (r.top < window.innerHeight * 1.5) n.classList.add("is-visible");
        });
    }, 2500);

    return () => {
      window.clearTimeout(failsafe);
      io.disconnect();
    };
  });

  return null;
}
