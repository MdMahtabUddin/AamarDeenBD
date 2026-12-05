import { NextRequest, NextResponse } from "next/server";
import { HadithItem } from "@/lib/types";

// Open hadith data (Arabic + Bengali + English) from the fawazahmed0
// hadith-api, served via jsDelivr CDN. Design on the client is unchanged;
// only the information source is external.
const BOOKS: Record<string, { en: string; bn: string }> = {
  bukhari: { en: "Sahih al-Bukhari", bn: "সহীহ বুখারী" },
  muslim: { en: "Sahih Muslim", bn: "সহীহ মুসলিম" },
  abudawud: { en: "Sunan Abu Dawud", bn: "সুনানে আবু দাউদ" },
  tirmidhi: { en: "Jami at-Tirmidhi", bn: "জামে তিরমিযী" },
  nasai: { en: "Sunan an-Nasa'i", bn: "সুনানে নাসায়ী" },
  ibnmajah: { en: "Sunan Ibn Majah", bn: "সুনানে ইবনে মাজাহ" },
  malik: { en: "Muwatta Malik", bn: "মুয়াত্তা মালিক" },
  nawawi: { en: "40 Hadith Nawawi", bn: "৪০ হাদীস নববী" },
};

interface ApiHadith {
  hadithnumber: number;
  text: string;
  grades?: Array<{ name: string; grade: string }>;
}

async function fetchEdition(book: string, lang: string, section: number) {
  const url = `https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/${lang}-${book}/sections/${section}.json`;
  const res = await fetch(url, { next: { revalidate: 86400 } });
  if (!res.ok) return null;
  return (await res.json()) as {
    metadata?: { section?: Record<string, string> };
    hadiths?: ApiHadith[];
  };
}

function mapGrade(raw: string | undefined, book: string): HadithItem["grade"] {
  const g = (raw || "").toLowerCase();
  if (g.includes("da'if") || g.includes("daif") || g.includes("weak")) return "Da'if";
  if (g.includes("hasan")) return "Hasan";
  if (g.includes("sahih")) return "Sahih";
  return book === "bukhari" || book === "muslim" ? "Sahih" : "Hasan";
}

export async function GET(req: NextRequest) {
  const book = req.nextUrl.searchParams.get("book") || "bukhari";
  const section = Number(req.nextUrl.searchParams.get("section") || "1");
  if (!BOOKS[book] || !Number.isInteger(section) || section < 1 || section > 200) {
    return NextResponse.json({ error: "Invalid book or section" }, { status: 400 });
  }

  const [ben, ara, eng] = await Promise.all([
    fetchEdition(book, "ben", section).catch(() => null),
    fetchEdition(book, "ara", section).catch(() => null),
    fetchEdition(book, "eng", section).catch(() => null),
  ]);

  if (!ben?.hadiths?.length) {
    return NextResponse.json({ hadiths: [], sectionName: "", hasMore: false });
  }

  const araByNumber = new Map((ara?.hadiths || []).map((h) => [h.hadithnumber, h]));
  const engByNumber = new Map((eng?.hadiths || []).map((h) => [h.hadithnumber, h]));
  const sectionName = ben.metadata?.section?.[String(section)] || `Chapter ${section}`;

  const hadiths: HadithItem[] = ben.hadiths.map((h) => {
    const araH = araByNumber.get(h.hadithnumber);
    const engH = engByNumber.get(h.hadithnumber);
    const gradeRaw = araH?.grades?.[0]?.grade || engH?.grades?.[0]?.grade;
    return {
      id: `${book}-${h.hadithnumber}`,
      category: sectionName,
      categoryBn: sectionName,
      arabic: araH?.text || "",
      bangla: h.text,
      english: engH?.text || "",
      collection: BOOKS[book].en,
      collectionBn: BOOKS[book].bn,
      book: sectionName,
      hadithNumber: String(h.hadithnumber),
      grade: mapGrade(gradeRaw, book),
    };
  });

  return NextResponse.json({ hadiths, sectionName, hasMore: true });
}
