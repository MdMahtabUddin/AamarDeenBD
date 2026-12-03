import { NextRequest, NextResponse } from "next/server";
import { KNOWLEDGE_ARTICLES } from "@/lib/services/knowledge";
import { VERIFIED_DUAS } from "@/lib/services/dua";
import { VERIFIED_HADITHS } from "@/lib/services/hadith";

export async function POST(req: NextRequest) {
  try {
    const { question, lang = "bn" } = (await req.json()) as {
      question?: string;
      lang?: "bn" | "en";
    };

    if (!question || !question.trim()) {
      return NextResponse.json({ error: "Question is required" }, { status: 400 });
    }

    const q = question.trim().toLowerCase();
    const keywords = q.split(/\s+/).filter((w) => w.length > 1);

    const matchedArticles = KNOWLEDGE_ARTICLES.filter((a) =>
      keywords.some(
        (k) =>
          a.questionBn.toLowerCase().includes(k) ||
          a.questionEn.toLowerCase().includes(k) ||
          a.shortAnswerBn.toLowerCase().includes(k) ||
          a.shortAnswerEn.toLowerCase().includes(k) ||
          a.category.toLowerCase().includes(k)
      )
    );

    const matchedDuas = VERIFIED_DUAS.filter((d) =>
      keywords.some(
        (k) =>
          d.titleBn.toLowerCase().includes(k) ||
          d.titleEn.toLowerCase().includes(k) ||
          d.meaningBn.toLowerCase().includes(k) ||
          d.meaningEn.toLowerCase().includes(k) ||
          d.categoryBn.toLowerCase().includes(k)
      )
    );

    const matchedHadiths = VERIFIED_HADITHS.filter((h) =>
      keywords.some(
        (k) =>
          h.bangla.toLowerCase().includes(k) ||
          h.english.toLowerCase().includes(k) ||
          h.categoryBn.toLowerCase().includes(k)
      )
    );

    const references: string[] = [];
    let answer = "";
    let madhhabNote = "";

    if (matchedArticles.length > 0) {
      const top = matchedArticles[0];
      answer = lang === "bn" ? `${top.shortAnswerBn}\n\n${top.detailedExplanationBn}` : `${top.shortAnswerEn}\n\n${top.detailedExplanationEn}`;
      references.push(...top.quranReferences, ...top.hadithReferences, ...top.scholarReferences);
      if (top.madhhabNotesBn || top.madhhabNotesEn) {
        madhhabNote = lang === "bn" ? top.madhhabNotesBn || "" : top.madhhabNotesEn || "";
      }
    } else if (matchedDuas.length > 0) {
      const top = matchedDuas[0];
      answer =
        lang === "bn"
          ? `${top.titleBn}\n\nআরবি: ${top.arabic}\nউচ্চারণ: ${top.transliterationBn}\nঅর্থ: ${top.meaningBn}`
          : `${top.titleEn}\n\nArabic: ${top.arabic}\nMeaning: ${top.meaningEn}`;
      references.push(top.reference);
    } else if (matchedHadiths.length > 0) {
      const top = matchedHadiths[0];
      answer = lang === "bn" ? top.bangla : top.english;
      references.push(`${top.collection} #${top.hadithNumber} (${top.grade})`);
    } else {
      answer =
        lang === "bn"
          ? "দুঃখিত, আমাদের যাচাইকৃত জ্ঞানভাণ্ডারে এই নির্দিষ্ট প্রশ্নের সরাসরি উত্তর পাওয়া যায়নি। আমরা অনুমান বা অযাচাইকৃত কোনো রেফারেন্স তৈরি করি না। অনুগ্রহ করে বিষয়টি আরও নির্দিষ্ট করে খুঁজুন অথবা ব্যক্তিগত শরয়ী বিষয়ে একজন যোগ্য আলেমের পরামর্শ নিন।"
          : "I could not find a direct verified entry for this exact question in our curated Islamic knowledge base. AmarDeen does not fabricate sources or rulings. Please try rephrasing or consult a qualified Islamic scholar for personal rulings.";
    }

    return NextResponse.json({
      answer,
      madhhabNote: madhhabNote || null,
      references: Array.from(new Set(references)),
      disclaimer:
        lang === "bn"
          ? "AI-উৎপাদিত উত্তর কেবল শিক্ষামূলক উদ্দেশ্যে প্রদান করা হয়েছে এবং এটিকে ফতোয়া হিসেবে গণ্য করা যাবে না। ব্যক্তিগত ও জটিল মাসআলার জন্য যোগ্য আলেমের শরণাপন্ন হোন।"
          : "AI-generated answers are for educational purposes and should not be treated as a fatwa. Consult a qualified Islamic scholar for personal rulings.",
    });
  } catch {
    return NextResponse.json({ error: "Failed to process question" }, { status: 500 });
  }
}
