import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { fetchSurahAyahs, getSurahBySlugOrNumber } from "@/lib/services/quran";
import { QuranReader } from "@/components/quran/QuranReader";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const surah = getSurahBySlugOrNumber(slug);
  if (!surah) return { title: "Surah Not Found" };

  return {
    title: `Surah ${surah.nameEnglish} (${surah.nameBangla}) — Read Quran`,
    description: `Read Surah ${surah.nameEnglish} (${surah.nameBangla}) with Arabic text, Bangla & English translations, and audio recitation.`,
    alternates: { canonical: `/quran/surah/${surah.slug}` },
  };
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
