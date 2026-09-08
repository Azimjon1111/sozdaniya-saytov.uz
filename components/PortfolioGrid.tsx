"use client";

import { useState } from "react";
import { WORKS, WORK_CATEGORIES } from "@/content/portfolio";
import { WorkCard } from "./WorkCard";

export function PortfolioGrid() {
  const [active, setActive] = useState("Все");
  const list = active === "Все" ? WORKS : WORKS.filter((w) => w.category === active);

  return (
    <>
      <div data-reveal className="mb-10 flex flex-wrap gap-2">
        {WORK_CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            aria-pressed={active === c}
            className={`rounded-full border px-4 py-2 text-[13.5px] font-medium transition-all duration-300 ${
              active === c
                ? "border-brand-800 bg-brand-800 text-white"
                : "border-line text-muted hover:border-brand-400 hover:text-brand-800"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((w, i) => (
          <WorkCard key={w.slug} work={w} priority={i < 3} />
        ))}
      </div>
    </>
  );
}
