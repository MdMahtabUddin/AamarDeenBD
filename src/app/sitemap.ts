import type { MetadataRoute } from "next";
import { SURAH_LIST } from "@/lib/services/quran";
import { DUA_CATEGORIES } from "@/lib/services/dua";
import { KNOWLEDGE_ARTICLES } from "@/lib/services/knowledge";
import { BANGLADESH_CITIES } from "@/lib/services/prayer";
import { SITE_URL } from "@/lib/seo";

type Entry = MetadataRoute.Sitemap[number];

function entry(
  path: string,
  priority: number,
  changeFrequency: Entry["changeFrequency"]
): Entry {
  return {
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    priority,
    changeFrequency,
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  // Indexable static pages only — /admin, /login, /profile and /search are
  // noindex and deliberately excluded.
  const staticRoutes: Entry[] = [
    entry("", 1.0, "daily"),
    entry("/prayer-times", 0.95, "daily"),
    entry("/quran", 0.95, "weekly"),
    entry("/dua", 0.9, "weekly"),
    entry("/hadith", 0.9, "weekly"),
    entry("/ramadan", 0.85, "weekly"),
    entry("/islamic-questions", 0.85, "weekly"),
    entry("/zakat-calculator", 0.85, "monthly"),
    entry("/qibla", 0.8, "monthly"),
    entry("/names-of-allah", 0.8, "monthly"),
    entry("/islamic-calendar", 0.8, "daily"),
    entry("/dhikr", 0.75, "monthly"),
    entry("/mosques", 0.75, "weekly"),
    entry("/amal", 0.7, "monthly"),
    entry("/ask-ai", 0.6, "monthly"),
  ];

  const bdCityRoutes = Object.keys(BANGLADESH_CITIES).map((city) =>
    entry(`/bd/prayer-times/${city}`, 0.85, "daily")
  );

  const surahRoutes = SURAH_LIST.map((s) =>
    entry(`/quran/surah/${s.slug}`, 0.8, "monthly")
  );

  const duaRoutes = DUA_CATEGORIES.map((c) =>
    entry(`/dua/${c.slug}`, 0.75, "monthly")
  );

  const knowledgeRoutes = KNOWLEDGE_ARTICLES.map((a) =>
    entry(`/islamic-questions/${a.slug}`, 0.8, "monthly")
  );

  return [
    ...staticRoutes,
    ...bdCityRoutes,
    ...surahRoutes,
    ...duaRoutes,
    ...knowledgeRoutes,
  ];
}
