import { NextRequest, NextResponse } from "next/server";
import { SURAH_LIST } from "@/lib/services/quran";
import { VERIFIED_DUAS } from "@/lib/services/dua";
import { VERIFIED_HADITHS } from "@/lib/services/hadith";
import { KNOWLEDGE_ARTICLES } from "@/lib/services/knowledge";

const DHIKR_ITEMS = [
  { id: "subhanallah", titleEn: "SubhanAllah", titleBn: "সুবহানাল্লাহ" },
  { id: "alhamdulillah", titleEn: "Alhamdulillah", titleBn: "আলহামদুলিল্লাহ" },
  { id: "allahuakbar", titleEn: "Allahu Akbar", titleBn: "আল্লাহু আকবার" },
  { id: "astaghfirullah", titleEn: "Astaghfirullah", titleBn: "আস্তাগফিরুল্লাহ" },
  { id: "lailahaillallah", titleEn: "La ilaha illallah", titleBn: "লা ইলাহা ইল্লাল্লাহ" },
  { id: "durood", titleEn: "Durood Sharif", titleBn: "দরূদ শরীফ" },
];

export async function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get("q") || "").trim().toLowerCase();
  if (!q) {
    return NextResponse.json({ quran: [], duas: [], hadiths: [], articles: [], dhikr: [] });
  }

  const quran = SURAH_LIST.filter(
    (s) =>
      s.nameEnglish.toLowerCase().includes(q) ||
      s.nameBangla.toLowerCase().includes(q) ||
      s.nameArabic.includes(q) ||
      s.meaningBn.toLowerCase().includes(q) ||
      s.meaningEn.toLowerCase().includes(q) ||
      String(s.number) === q
  ).slice(0, 10);

  const duas = VERIFIED_DUAS.filter(
    (d) =>
      d.titleBn.toLowerCase().includes(q) ||
      d.titleEn.toLowerCase().includes(q) ||
      d.meaningBn.toLowerCase().includes(q) ||
      d.meaningEn.toLowerCase().includes(q) ||
      d.categoryBn.toLowerCase().includes(q) ||
      d.category.toLowerCase().includes(q)
  ).slice(0, 10);

  const hadiths = VERIFIED_HADITHS.filter(
    (h) =>
      h.bangla.toLowerCase().includes(q) ||
      h.english.toLowerCase().includes(q) ||
      h.categoryBn.toLowerCase().includes(q) ||
      h.category.toLowerCase().includes(q) ||
      h.collection.toLowerCase().includes(q)
  ).slice(0, 10);

  const articles = KNOWLEDGE_ARTICLES.filter(
    (a) =>
      a.questionBn.toLowerCase().includes(q) ||
      a.questionEn.toLowerCase().includes(q) ||
      a.shortAnswerBn.toLowerCase().includes(q) ||
      a.shortAnswerEn.toLowerCase().includes(q)
  ).slice(0, 10);

  const dhikr = DHIKR_ITEMS.filter(
    (d) => d.titleBn.toLowerCase().includes(q) || d.titleEn.toLowerCase().includes(q)
  );

  return NextResponse.json({ quran, duas, hadiths, articles, dhikr });
}
