export type Work = {
  slug: string;
  title: string;
  summary: string;
  image: string;
  url?: string;
  category: string;
  tags: string[];
  result: string;
};

/** Реальные проекты команды Innosoft Systems. */
export const WORKS: Work[] = [
  {
    slug: "grandpharm",
    title: "Grandpharm",
    summary:
      "Логистическая экосистема для крупного фармдистрибьютора: маршрутизация курьеров, склад, заказы, Telegram-бот и мобильное приложение.",
    image: "/portfolio/grandpharm.webp",
    url: "https://grandpharm.uz/",
    category: "Медицина",
    tags: ["Next.js", "Nest.js", "PostgreSQL", "React Native"],
    result: "Время в пути курьеров сокращено, каждая доставка отслеживается онлайн",
  },
  {
    slug: "sts-market",
    title: "STS Market",
    summary:
      "Интернет-магазин со сложным каталогом, фильтрами, корзиной и мультиязычностью на Next.js.",
    image: "/portfolio/sts-market.webp",
    url: "https://www.stsmarket.uz/ru",
    category: "Интернет-магазин",
    tags: ["Next.js", "Tailwind CSS", "Radix UI"],
    result: "Каталог, оформление заказа и SEO-структура под коммерческие запросы",
  },
  {
    slug: "mesmer",
    title: "Mesmer",
    summary:
      "Корпоративный сайт строительной компании с презентацией объектов и мультиязычной версией.",
    image: "/portfolio/mesmer.webp",
    url: "https://mesmer.uz/en",
    category: "Строительство",
    tags: ["Next.js", "Tailwind CSS", "Shadcn UI"],
    result: "Премиальная подача проектов и рост входящих обращений",
  },
  {
    slug: "suvmash-jsc",
    title: "SUVMASH JSC",
    summary:
      "Сайт промышленного предприятия: каталог продукции, документы, тендерная информация.",
    image: "/portfolio/suvmash-jsc.webp",
    url: "https://suvmash.uz",
    category: "Промышленность",
    tags: ["Next.js", "Nest.js", "MongoDB"],
    result: "Единая точка входа для партнёров и заказчиков",
  },
  {
    slug: "tezlift",
    title: "Tez Lift",
    summary:
      "Автоматизация лифтового сервиса: QR-заявки из кабины, автоназначение мастера, карта, отчёты, Telegram-бот.",
    image: "/portfolio/tezlift.webp",
    category: "Бизнес-система",
    tags: ["Next.js", "Nest.js", "PostgreSQL", "Telegram Bot"],
    result: "Диспетчерская работает без ручного распределения заявок",
  },
  {
    slug: "drkim",
    title: "DrKim",
    summary:
      "Сайт медицинской клиники: услуги, врачи, онлайн-запись и понятная структура для поиска.",
    image: "/portfolio/drkim.webp",
    url: "https://www.drkim.uz/",
    category: "Медицина",
    tags: ["React", "Tailwind CSS"],
    result: "Записи с сайта вместо звонков в регистратуру",
  },
  {
    slug: "oikos",
    title: "Oikos",
    summary:
      "Сайт-каталог декоративных покрытий с подбором по коллекциям и дилерской сетью.",
    image: "/portfolio/oikos.webp",
    url: "https://oikos-paint.uz",
    category: "Строительство",
    tags: ["Next.js", "Nest.js", "MongoDB"],
    result: "Каталог из 400+ позиций с фильтрами и быстрым поиском",
  },
  {
    slug: "sbm-food",
    title: "SBM Food",
    summary:
      "E-commerce для продуктовой компании: каталог, корзина, интеграция с учётной системой.",
    image: "/portfolio/sbm-food.webp",
    url: "https://sbmfood.uz",
    category: "Интернет-магазин",
    tags: ["Next.js", "Nest.js", "MongoDB"],
    result: "Онлайн-канал продаж запущен за 6 недель",
  },
  {
    slug: "serkon-east",
    title: "Serkon East",
    summary:
      "Корпоративный сайт с презентацией направлений бизнеса и формой для B2B-заявок.",
    image: "/portfolio/serkon-east.webp",
    url: "https://serkon.uz/",
    category: "Бизнес",
    tags: ["Next.js", "Nest.js", "MongoDB"],
    result: "Понятная структура и рост качества входящих лидов",
  },
  {
    slug: "shayana-farm",
    title: "Shayana Farm",
    summary:
      "Сайт производителя с презентацией продукции, сертификатов и экспортных направлений.",
    image: "/portfolio/shayana-farm.webp",
    url: "https://shayanafarm.com/",
    category: "Медицина",
    tags: ["Next.js", "Nest.js", "Tailwind CSS"],
    result: "Выход на зарубежных партнёров через сайт",
  },
  {
    slug: "logistatrans",
    title: "LogistaTrans",
    summary:
      "Сайт транспортно-логистической компании с расчётом маршрутов и заявкой на перевозку.",
    image: "/portfolio/logistatrans.webp",
    url: "https://logistatrans.com",
    category: "Логистика",
    tags: ["Next.js", "Nest.js", "MongoDB"],
    result: "Запуск за 1 месяц под ключ",
  },
  {
    slug: "gci",
    title: "GCI Labs",
    summary:
      "Сайт лаборатории: услуги, прайс, результаты анализов и запись на исследование.",
    image: "/portfolio/gci.webp",
    url: "https://gci-labs.uz",
    category: "Медицина",
    tags: ["Next.js", "Nest.js", "Tailwind CSS"],
    result: "Онлайн-запись и личный кабинет пациента",
  },
  {
    slug: "rememberme",
    title: "RememberMe",
    summary:
      "Цифровая мемориальная платформа с интерактивными страницами и доступом по QR-коду.",
    image: "/portfolio/rememberme.webp",
    url: "https://rememberme.uz",
    category: "Платформа",
    tags: ["Next.js", "Nest.js", "MongoDB"],
    result: "Полноценный продукт запущен за 2 месяца",
  },
  {
    slug: "atlet",
    title: "Atlet",
    summary:
      "Быстрый лендинг спортивного бренда с акцентом на конверсию и мобильную версию.",
    image: "/portfolio/atlet.webp",
    url: "https://atlet.uz",
    category: "Landing Page",
    tags: ["Next.js", "Tailwind CSS"],
    result: "Собран и запущен за 3 недели",
  },
  {
    slug: "elma-lms",
    title: "ELMA LMS",
    summary:
      "Система обучения сотрудников: курсы, тесты, прогресс и аналитика по отделам.",
    image: "/portfolio/elma-lms.webp",
    category: "Бизнес-система",
    tags: ["Next.js", "Nest.js", "MongoDB"],
    result: "Обучение персонала переведено в онлайн",
  },
  {
    slug: "tamerlan-marketing",
    title: "Tamerlan Marketing",
    summary:
      "Интернет-магазин с каталогом, акциями и интеграцией платёжных систем Узбекистана.",
    image: "/portfolio/tamerlan-marketing.webp",
    url: "https://tamerlan-marketing.uz",
    category: "Интернет-магазин",
    tags: ["Next.js", "Nest.js", "MongoDB"],
    result: "Онлайн-оплата Payme и Click подключена",
  },
  {
    slug: "dentium",
    title: "Dentium",
    summary:
      "Сайт стоматологической компании с каталогом оборудования и обучающими программами.",
    image: "/portfolio/dentium.webp",
    url: "https://www.dentium.uz/",
    category: "Медицина",
    tags: ["React", "Tailwind CSS"],
    result: "Каталог и заявки на обучение в одном месте",
  },
  {
    slug: "ung-academy",
    title: "UNG Academy",
    summary:
      "Сайт образовательного центра: программы, преподаватели, запись на обучение.",
    image: "/portfolio/ung-academy.webp",
    url: "https://www.ung.academy",
    category: "Образование",
    tags: ["Next.js", "Nest.js", "MongoDB"],
    result: "Поток заявок на курсы с органического трафика",
  },
];

export const WORK_CATEGORIES = [
  "Все",
  ...Array.from(new Set(WORKS.map((w) => w.category))),
];
