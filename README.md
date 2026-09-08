# sozdaniya-saytov.uz

Продающий сайт домена **sozdaniya-saytov.uz** — создание сайтов в Узбекистане.
Русскоязычный, статически генерируемый, оптимизированный под поисковые запросы
вида «создание сайтов», «создание сайта под ключ», «заказать сайт».

Powered by [Innosoft Systems](https://innosoft-systems.uz).

## Стек

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · next/font.
Внешних зависимостей для анимаций нет — всё на CSS и одном IntersectionObserver.

## Запуск

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # прод-сборка, все страницы статические
npm start
```

## Структура

```
app/
  page.tsx              главная (лендинг)
  [slug]/page.tsx       10 «money pages» — рендерятся из content/services.ts
  blog/                 блог и 10 статей
  portfolio/ tseny/ kontakty/
  sitemap.ts robots.ts manifest.ts opengraph-image.tsx
components/             Header, Footer, Waves, Reveal, Counter, LeadForm, Faq, …
content/
  site.ts               контакты, реквизиты, статистика — правится здесь
  services.ts           услуги: тексты, состав работ, тарифы, FAQ
  portfolio.ts          проекты
  blog/                 статьи (по файлу на статью) + index.ts
lib/
  schema.ts             JSON-LD (Schema.org)
  seo.ts                сборка Metadata
```

## Что где менять

- **Телефон, адрес, соцсети, цифры «150+ проектов»** → `content/site.ts`
- **Услуги, цены, FAQ услуг** → `content/services.ts`
- **Портфолио** → `content/portfolio.ts` (картинки в `public/portfolio/`)
- **Статьи** → новый файл в `content/blog/`, затем импорт в `content/blog/index.ts`

Новая услуга или статья автоматически попадает в меню, футер, `sitemap.xml`
и получает свою страницу — отдельные роуты создавать не нужно.

## SEO

- Уникальные `title`, `description` и `canonical` на каждой странице, один `<h1>`
- JSON-LD одним `@graph`: `ProfessionalService`, `WebSite`, `Service`,
  `Article`, `FAQPage`, `BreadcrumbList`, `OfferCatalog`
- `sitemap.xml`, `robots.txt` (в т.ч. разрешены GPTBot / PerplexityBot / ClaudeBot)
- Все страницы отдаются статическим HTML — робот видит полный текст без JS
- Анимация первого экрана — чистый CSS, чтобы не задерживать LCP

## Перед публикацией

1. Заменить телефон, email и адрес в `content/site.ts` на реальные.
2. Подключить приём заявок: сейчас `components/LeadForm.tsx` отправляет заявку
   в Telegram. Для CRM/почты — заменить обработчик `handleSubmit`.
3. Добавить Google Analytics / Яндекс.Метрику и подтвердить домен
   в Google Search Console, отправить `sitemap.xml`.
