import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { fetchSurahAyahs, getSurahBySlugOrNumber } from "@/lib/services/quran";
import { QuranReader } from "@/components/quran/QuranReader";
import { pageMetadata, breadcrumbJsonLd, HOME_CRUMB } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const surah = getSurahBySlugOrNumber(slug);
  if (!surah) return { title: "Surah Not Found" };

  const revelationBn = surah.revelationType === "Meccan" ? "মাক্কী" : "মাদানী";
  return pageMetadata({
    title: `সূরা ${surah.nameBangla} — Surah ${surah.nameEnglish} বাংলা অনুবাদসহ`,
    description: `সূরা ${surah.nameBangla} (${surah.nameEnglish}, অর্থ: ${surah.meaningBn}) পড়ুন আরবি মূল পাঠ, বাংলা উচ্চারণ, বাংলা ও ইংরেজি অনুবাদ এবং অডিও তিলাওয়াতসহ। ${revelationBn} সূরা, মোট ${surah.ayahCount}টি আয়াত।`,
    path: `/quran/surah/${surah.slug}`,
    keywords: [
      `সূরা ${surah.nameBangla}`,
      `Surah ${surah.nameEnglish}`,
      `সূরা ${surah.nameBangla} বাংলা অনুবাদ`,
      "কুরআন",
      "Bangla Quran",
    ],
  });
}

export default async function SurahPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const surah = getSurahBySlugOrNumber(slug);
  if (!surah) notFound();

  const ayahs = await fetchSurahAyahs(surah.number);

  return (
    <div className="space-y-5 animate-fade-up">
      <JsonLd
        data={breadcrumbJsonLd([
          HOME_CRUMB,
          { name: "আল-কুরআন (Quran)", path: "/quran" },
          { name: `সূরা ${surah.nameBangla} (Surah ${surah.nameEnglish})`, path: `/quran/surah/${surah.slug}` },
        ])}
      />
      <Link
        href="/quran"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 dark:text-emerald-400 hover:underline"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>All Surahs / সকল সূরা</span>
      </Link>
      <QuranReader surah={surah} ayahs={ayahs} />
    </div>
  );
}
