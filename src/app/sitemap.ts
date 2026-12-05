import type { MetadataRoute } from "next";
import { SURAH_LIST } from "@/lib/services/quran";
import { DUA_CATEGORIES } from "@/lib/services/dua";
import { KNOWLEDGE_ARTICLES } from "@/lib/services/knowledge";
import { BANGLADESH_CITIES } from "@/lib/services/prayer";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://aamar-deen.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/prayer-times",
    "/quran",
    "/dua",
    "/hadith",
    "/dhikr",
    "/amal",
    "/qibla",
    "/zakat-calculator",
    "/ramadan",
    "/islamic-questions",
    "/islamic-calendar",
    "/names-of-allah",
    "/ask-ai",
    "/mosques",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
  }));

  const surahRoutes = SURAH_LIST.map((s) => ({
    url: `${BASE_URL}/quran/surah/${s.slug}`,
    lastModified: new Date(),
  }));

  const duaRoutes = DUA_CATEGORIES.map((c) => ({
    url: `${BASE_URL}/dua/${c.slug}`,
    lastModified: new Date(),
  }));

  const knowledgeRoutes = KNOWLEDGE_ARTICLES.map((a) => ({
    url: `${BASE_URL}/islamic-questions/${a.slug}`,
    lastModified: new Date(),
  }));

  const bdCityRoutes = Object.keys(BANGLADESH_CITIES).map((city) => ({
    url: `${BASE_URL}/bd/prayer-times/${city}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...bdCityRoutes, ...surahRoutes, ...duaRoutes, ...knowledgeRoutes];
}
