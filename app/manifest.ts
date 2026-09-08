import type { MetadataRoute } from "next";
import { SITE } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: "sozdaniya-saytov.uz",
    description:
      "Создание сайтов в Узбекистане под ключ: лендинги, корпоративные сайты и интернет-магазины.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#084E81",
    lang: "ru",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
