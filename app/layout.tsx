import type { Metadata, Viewport } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { SITE } from "@/content/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RevealProvider } from "@/components/Reveal";
import { Jsonld } from "@/components/Jsonld";
import { graph, organizationSchema, websiteSchema } from "@/lib/schema";

const poppins = Poppins({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Создание сайтов в Узбекистане — разработка под ключ от 4 млн сум",
    template: "%s",
  },
  description:
    "Создание сайтов в Узбекистане под ключ: лендинги, корпоративные сайты, интернет-магазины. Разработка на React и Next.js, SEO-подготовка, срок 7–30 дней, гарантия 12 месяцев.",
  applicationName: SITE.name,
  authors: [{ name: SITE.brand, url: SITE.parentUrl }],
  creator: SITE.brand,
  publisher: SITE.brand,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    locale: "ru_UZ",
    url: SITE.url,
    siteName: SITE.name,
  },
  formatDetection: { telephone: true },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#084E81",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${poppins.variable} ${inter.variable}`}>
      <body>
        {/* Без JS scroll-reveal не сработает — показываем такие блоки сразу. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <Jsonld data={graph(organizationSchema(), websiteSchema())} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-800 focus:px-4 focus:py-2 focus:text-white"
        >
          К основному содержанию
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <RevealProvider />
      </body>
    </html>
  );
}
