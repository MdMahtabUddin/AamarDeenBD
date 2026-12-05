import { NextRequest, NextResponse } from "next/server";
import { DuaItem } from "@/lib/types";
import { arabicToBanglaPronunciation } from "@/lib/utils/arabicToBangla";

// Open dua data from the official Hisnul Muslim (Fortress of the Muslim)
// API. Client design is unchanged; only the information source is external.
interface HisnCategory {
  ID: number;
  TITLE: string;
}
interface HisnDua {
  ID: number;
  ARABIC_TEXT: string;
  TRANSLITERATED_TEXT?: string;
  TRANSLATED_TEXT?: string;
  REPEAT?: number;
  AUDIO?: string;
}

export async function GET(req: NextRequest) {
  const category = req.nextUrl.searchParams.get("category");

  if (!category) {
    const res = await fetch("https://www.hisnmuslim.com/api/en/husn_en.json", {
      next: { revalidate: 86400 },
    });
    if (!res.ok) return NextResponse.json({ categories: [] });
    const data = (await res.json()) as { English?: HisnCategory[] };
    return NextResponse.json({
      categories: (data.English || []).map((c) => ({ id: c.ID, title: c.TITLE })),
    });
  }

  const id = Number(category);
  if (!Number.isInteger(id) || id < 1 || id > 300) {
    return NextResponse.json({ error: "Invalid category" }, { status: 400 });
  }
  const res = await fetch(`https://www.hisnmuslim.com/api/en/${id}.json`, {
    next: { revalidate: 86400 },
  });
  if (!res.ok) return NextResponse.json({ duas: [] });
  const data = (await res.json()) as Record<string, HisnDua[]>;
  const [title, items] = Object.entries(data)[0] || ["Hisnul Muslim", []];

  const duas: DuaItem[] = (items || []).map((d) => ({
    id: `hisn-${d.ID}`,
    slug: `hisn-${id}`,
    category: title,
    categoryBn: title,
    titleEn: title,
    titleBn: title,
    arabic: d.ARABIC_TEXT,
    transliterationBn: arabicToBanglaPronunciation(d.ARABIC_TEXT),
    meaningBn: d.TRANSLATED_TEXT || "",
    meaningEn: d.TRANSLATED_TEXT || "",
    reference: "Hisnul Muslim (Fortress of the Muslim)",
    whenToReadBn: d.REPEAT && d.REPEAT > 1 ? `${d.REPEAT} বার পাঠ করুন` : "",
    whenToReadEn: d.REPEAT && d.REPEAT > 1 ? `Repeat ${d.REPEAT} times` : "",
  }));

  return NextResponse.json({ duas, title });
}
