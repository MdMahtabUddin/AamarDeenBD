import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DUA_CATEGORIES, VERIFIED_DUAS } from "@/lib/services/dua";
import { DuaCard } from "@/components/dua/DuaCard";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = DUA_CATEGORIES.find((c) => c.slug === category);
  const title = cat ? `${cat.en} (${cat.bn}) — Authentic Duas` : "Duas";
  return {
    title,
    description: `Authentic Islamic Duas for ${cat?.en || category} with Arabic, Bangla pronunciation, translation, and references.`,
    alternates: { canonical: `/dua/${category}` },
  };
}

export default async function DuaCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = DUA_CATEGORIES.find((c) => c.slug === category);
  const items = VERIFIED_DUAS.filter((d) => d.slug === category);

  return (
    <div className="space-y-6 animate-fade-up">
      <Link
        href="/dua"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 dark:text-emerald-400 hover:underline"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>All Duas / সকল দোয়া</span>
      </Link>

      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-emerald-950 dark:text-emerald-50">
          🤲 {cat ? `${cat.bn} (${cat.en})` : category}
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 p-8 text-center text-sm text-slate-600 dark:text-emerald-100/70">
          More verified Duas for this category are being curated and verified with scholarly references.{" "}
          <Link href="/dua" className="text-emerald-700 dark:text-emerald-400 font-semibold underline">
            Browse available Duas
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((dua) => (
            <DuaCard key={dua.id} dua={dua} />
          ))}
        </div>
      )}
    </div>
  );
}
