"use client";

import { useState } from "react";
import { SITE } from "@/content/site";

const TASKS = [
  "Landing Page",
  "Корпоративный сайт",
  "Интернет-магазин",
  "Редизайн",
  "CRM / сервис",
  "Ещё не решил",
];

export function LeadForm({ source = "main" }: { source?: string }) {
  const [task, setTask] = useState(TASKS[1]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [sent, setSent] = useState(false);

  const message = [
    `Заявка с сайта ${SITE.domain}`,
    `Раздел: ${source}`,
    `Задача: ${task}`,
    name && `Имя: ${name}`,
    phone && `Телефон: ${phone}`,
    comment && `Комментарий: ${comment}`,
  ]
    .filter(Boolean)
    .join("\n");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Бэкенда нет — отправляем в Telegram, самый быстрый канал для менеджера.
    window.open(`${SITE.telegram}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
    setSent(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-white/15 bg-white/8 p-6 backdrop-blur-md sm:p-8"
    >
      <fieldset className="mb-6">
        <legend className="eyebrow mb-3 text-brand-300">Что нужно</legend>
        <div className="flex flex-wrap gap-2">
          {TASKS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTask(t)}
              aria-pressed={task === t}
              className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-all duration-300 ${
                task === t
                  ? "border-white bg-white text-brand-900"
                  : "border-white/25 text-brand-100 hover:border-white/60"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="sr-only">Ваше имя</span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ваше имя"
            className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3.5 text-[15px] text-white placeholder:text-brand-200/70 outline-none transition-colors focus:border-white focus:bg-white/15"
          />
        </label>
        <label className="block">
          <span className="sr-only">Телефон</span>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+998 __ ___ __ __"
            className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3.5 text-[15px] text-white placeholder:text-brand-200/70 outline-none transition-colors focus:border-white focus:bg-white/15"
          />
        </label>
      </div>

      <label className="mt-3 block">
        <span className="sr-only">Комментарий</span>
        <textarea
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Коротко о задаче — необязательно"
          className="w-full resize-none rounded-xl border border-white/20 bg-white/10 px-4 py-3.5 text-[15px] text-white placeholder:text-brand-200/70 outline-none transition-colors focus:border-white focus:bg-white/15"
        />
      </label>

      <button
        type="submit"
        className="shine mt-5 w-full rounded-full bg-white px-6 py-4 display text-[15px] text-brand-900 transition-transform duration-300 hover:scale-[1.015]"
      >
        {sent ? "Отправлено — ответим в Telegram" : "Получить расчёт за 15 минут"}
      </button>

      <p className="mt-4 text-center text-[12.5px] leading-relaxed text-brand-200">
        Нажимая кнопку, вы соглашаетесь с обработкой персональных данных.
        Перезвоним в рабочее время: {SITE.hours.label}.
      </p>
    </form>
  );
}
