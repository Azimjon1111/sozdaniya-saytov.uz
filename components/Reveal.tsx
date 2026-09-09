"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Один общий IntersectionObserver на всю страницу — вешает .is-visible
 * на любой элемент с [data-reveal]. Дешевле, чем обёртка на каждый блок.
 *
 * Важно: при клиентской навигации разметка страницы заменяется, а этот
 * компонент живёт в layout и сам не перерисовывается. Поэтому новые узлы
 * ловим двумя способами — по смене pathname и через MutationObserver
 * (он же покрывает стриминг и Suspense). Без этого блоки следующей
 * страницы остались бы с opacity: 0.
 */
export function RevealProvider() {
  const pathname = usePathname();

  useEffect(() => {
    const showAll = (root: ParentNode = document) =>
      root
        .querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)")
        .forEach((n) => n.classList.add("is-visible"));

    if (typeof IntersectionObserver === "undefined") {
      showAll();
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

    const observeAll = () =>
      document
        .querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)")
        .forEach((n) => io.observe(n));

    observeAll();

    // Узлы, добавленные после этого эффекта (навигация, стриминг).
    const mo = new MutationObserver((records) => {
      for (const r of records) {
        for (const node of r.addedNodes) {
          if (!(node instanceof HTMLElement)) continue;
          if (node.matches("[data-reveal]")) io.observe(node);
          node
            .querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)")
            .forEach((n) => io.observe(n));
        }
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    // Страховка: если наблюдатель не сработал (нулевой вьюпорт, фоновая
    // вкладка) — через пару секунд показываем всё, что уже близко к экрану.
    const failsafe = window.setTimeout(() => {
      document
        .querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)")
        .forEach((n) => {
          if (n.getBoundingClientRect().top < window.innerHeight * 1.5) {
            n.classList.add("is-visible");
          }
        });
    }, 2000);

    return () => {
      window.clearTimeout(failsafe);
      mo.disconnect();
      io.disconnect();
    };
  }, [pathname]);

  return null;
}
