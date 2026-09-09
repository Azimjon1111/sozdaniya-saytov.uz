export const SITE = {
  domain: "sozdaniya-saytov.uz",
  url: "https://sozdaniya-saytov.uz",
  name: "Создание сайтов в Узбекистане",
  legalName: "Innosoft Systems",
  brand: "Innosoft Systems",
  parentUrl: "https://innosoft-systems.uz",
  tagline: "Создание сайтов в Узбекистане — от идеи до первых заявок",
  // NAP берём из innosoft-systems.uz: адрес, телефон и почта должны
  // совпадать посимвольно на обоих доменах, иначе локальный поиск
  // считает это разными организациями.
  phone: "+998 91 055 55 11",
  phoneHref: "+998910555511",
  telegram: "https://t.me/azimjon_bekmurodov",
  email: "info@innosoft-systems.uz",
  address: {
    street: "Инновационный центр U-ENTER, улица Шахрисабз",
    city: "Ташкент",
    region: "Ташкент",
    postal: "700093",
    country: "UZ",
  },
  geo: { lat: 41.3057459, lng: 69.2813832 },
  map: "https://maps.app.goo.gl/ChX199cr3tXeJJcQ8",
  hours: {
    label: "Пн–Сб, 09:00–21:00",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "21:00",
  },
  priceFrom: 4_000_000,
  currency: "UZS",
  founded: "2021",
  stats: {
    projects: 150,
    developers: 10,
    years: 5,
    warranty: 12,
  },
  social: [
    { label: "Telegram", href: "https://t.me/azimjon_bekmurodov" },
    { label: "Instagram", href: "https://instagram.com/innosoft_systems" },
    { label: "LinkedIn", href: "https://linkedin.com/company/innosoft-systems" },
  ],
} as const;

export const NAV = [
  { label: "Услуги", href: "/#uslugi" },
  { label: "Этапы", href: "/#etapy" },
  { label: "Портфолио", href: "/portfolio" },
  { label: "Цены", href: "/tseny" },
  { label: "Блог", href: "/blog" },
  { label: "Контакты", href: "/kontakty" },
];
