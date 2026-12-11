import type { NextConfig } from "next";

/**
 * Domen to'liq innosoft-systems.uz ga ko'chirilgan (308). Har bir eski sahifa
 * asosiy saytdagi eng mos sahifaga, qolgan hamma manzil DEFAULT_TARGET ga boradi.
 * Google Search Console tasdiqlash fayli (google*.html) yo'naltirilmaydi.
 */
const MOVED_TO = "https://innosoft-systems.uz";
const DEFAULT_TARGET = "/ru";
const MOVED: [string, string][] = [
  ["/portfolio", "/ru/proekty"],
  ["/tseny", "/ru/tseny"],
  ["/blog", "/ru/blog"],
  ["/kontakty", "/ru/kontakty"],
  ["/sozdanie-sayta-pod-klyuch", "/ru/uslugi/zakazat-sayt"],
  ["/sozdanie-korporativnogo-sayta", "/ru/uslugi/korporativnye-sayty"],
  ["/sozdanie-landing-page", "/ru/uslugi/lending-sayty"],
  ["/sozdanie-internet-magazina", "/ru/uslugi/internet-magazini"],
  ["/seo-pri-sozdanii-sayta", "/ru/uslugi/seo-uslugi"],
  ["/podderzhka-saytov", "/ru/uslugi/podderjka-saytov"],
  ["/redizayn-sayta", "/ru/uslugi/korporativnye-sayty"],
  ["/razrabotka-crm", "/ru/uslugi/crm-sistemy"],
  ["/blog/sozdanie-saytov-v-uzbekistane-rukovodstvo", "/ru/blog/kak-sozdat-sayt"],
  ["/blog/skolko-stoit-sozdanie-sayta", "/ru/blog/skolko-stoit-sozdanie-sayta"],
  ["/blog/etapy-sozdaniya-sayta", "/ru/blog/kak-sozdat-sayt"],
  ["/blog/landing-page-ili-mnogostranichnyy-sayt", "/ru/blog/komu-nuzhen-landing-page"],
  ["/blog/kak-vybrat-kompaniyu-dlya-sozdaniya-sayta", "/ru/blog/voprosy-pered-zakazom-sajta"],
  ["/blog/sozdanie-internet-magazina-chto-dolzhno-byt", "/ru/blog/kak-otkryt-internet-magazin"],
  ["/blog/seo-pri-sozdanii-sayta-pochemu-vazhno", "/ru/blog/chto-takoe-seo"],
  ["/blog/wordpress-tilda-ili-individualnaya-razrabotka", "/ru/blog/sozdat-sayt-besplatno"],
  ["/blog/15-oshibok-pri-sozdanii-sayta", "/ru/blog/oshibki-pri-sozdanii-sajta"],
  ["/blog/kak-sayt-pomogaet-uvelichit-prodazhi", "/ru/blog/polza-korporativnogo-sajta-dlya-biznesa"],
  ["/blog/:rest*", "/ru/blog"],
];
const movedRedirects = [
  ...MOVED.map(([source, to]) => ({ source, destination: MOVED_TO + to, permanent: true })),
  { source: "/robots.txt", destination: MOVED_TO + "/robots.txt", permanent: true },
  { source: "/sitemap.xml", destination: MOVED_TO + "/sitemap.xml", permanent: true },
  { source: "/", destination: MOVED_TO + DEFAULT_TARGET, permanent: true },
  {
    source: "/:path((?!google[0-9a-f]+\\.html$).*)",
    destination: MOVED_TO + DEFAULT_TARGET,
    permanent: true,
  },
];


const nextConfig: NextConfig = {
  async redirects() {
    return movedRedirects;
  },
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        source: "/portfolio/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
