export type Article = {
  slug: string;
  title: string;
  h1: string;
  description: string;
  keywords: string[];
  excerpt: string;
  category: string;
  date: string;
  updated?: string;
  readMinutes: number;
  /** HTML. Каждый <h2> обязан иметь id — из них собирается оглавление. */
  body: string;
  faq?: { q: string; a: string }[];
  related: string[];
};
