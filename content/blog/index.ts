import type { Article } from "./types";
import { article as a1 } from "./sozdanie-saytov-v-uzbekistane-rukovodstvo";
import { article as a2 } from "./skolko-stoit-sozdanie-sayta";
import { article as a3 } from "./etapy-sozdaniya-sayta";
import { article as a4 } from "./landing-page-ili-mnogostranichnyy-sayt";
import { article as a5 } from "./kak-vybrat-kompaniyu-dlya-sozdaniya-sayta";
import { article as a6 } from "./sozdanie-internet-magazina-chto-dolzhno-byt";
import { article as a7 } from "./seo-pri-sozdanii-sayta-pochemu-vazhno";
import { article as a8 } from "./wordpress-tilda-ili-individualnaya-razrabotka";
import { article as a9 } from "./15-oshibok-pri-sozdanii-sayta";
import { article as a10 } from "./kak-sayt-pomogaet-uvelichit-prodazhi";

export type { Article };

/** Порядок = приоритет в блоге (TOP-10 материалов домена). */
export const ARTICLES: Article[] = [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10];

const MAP = new Map(ARTICLES.map((a) => [a.slug, a]));

export function getArticle(slug: string) {
  return MAP.get(slug);
}

export function relatedArticles(slug: string, limit = 3) {
  const current = MAP.get(slug);
  if (!current) return [];
  const picked = current.related.map((s) => MAP.get(s)).filter(Boolean) as Article[];
  if (picked.length >= limit) return picked.slice(0, limit);
  const rest = ARTICLES.filter(
    (a) => a.slug !== slug && !picked.some((p) => p.slug === a.slug)
  );
  return [...picked, ...rest].slice(0, limit);
}

/** Оглавление собирается из <h2 id="..."> в теле статьи. */
export function tableOfContents(body: string) {
  const out: { id: string; title: string }[] = [];
  const re = /<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(body))) {
    out.push({ id: m[1], title: m[2].replace(/<[^>]+>/g, "").trim() });
  }
  return out;
}
