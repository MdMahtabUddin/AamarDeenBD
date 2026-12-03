"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useApp } from "@/components/providers/AppProvider";
import { SearchBox } from "@/components/common/SearchBox";
import { DuaItem, HadithItem, KnowledgeArticle, SurahMeta } from "@/lib/types";

interface SearchResults {
  quran: SurahMeta[];
  duas: DuaItem[];
  hadiths: HadithItem[];
  articles: KnowledgeArticle[];
  dhikr: { id: string; titleEn: string; titleBn: string }[];
}

function SearchContent() {
  const { lang } = useApp();
  const searchParams = useSearchParams();
  const q = searchParams.get("q") || "";
  const [results, setResults] = useState<SearchResults | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    const trimmed = q.trim();
    if (!trimmed) {
      queueMicrotask(() => {
        if (active) {
          setResults(null);
          setLoading(false);
        }
      });
      return () => {
        active = false;
      };
    }

    const run = async () => {
      setLoading(true);
      try {
        const r = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}`);
        const data = await r.json();
        if (active) setResults(data);
      } finally {
        if (active) setLoading(false);
      }
    };
    void run();

    return () => {
      active = false;
    };
  }, [q]);

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-emerald-950 dark:text-emerald-50 mb-4">
          🔍 {lang === "bn" ? "বৈশ্বিক ইসলামিক অনুসন্ধান" : "Global Islamic Search"}
        </h1>
        <SearchBox initialQuery={q} />
      </div>

      {loading && (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 rounded-2xl bg-emerald-900/5 animate-pulse" />
          ))}
        </div>
      )}

      {!loading && results && (
        <div className="space-y-6">
          {results.quran.length > 0 && (
            <section className="space-y-2.5">
              <h2 className="font-bold text-base">📖 Quran ({results.quran.length})</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {results.quran.map((s) => (
                  <Link
                    key={s.number}
                    href={`/quran/surah/${s.slug}`}
                    className="p-4 rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 hover:border-emerald-600/30"
                  >
                    <div className="font-bold text-sm">
                      {s.number}. {lang === "bn" ? s.nameBangla : s.nameEnglish}
                    </div>
                    <div className="text-xs text-slate-500">{s.nameArabic}</div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {results.duas.length > 0 && (
            <section className="space-y-2.5">
              <h2 className="font-bold text-base">🤲 Duas ({results.duas.length})</h2>
              <div className="grid grid-cols-1 gap-3">
                {results.duas.map((d) => (
                  <Link
                    key={d.id}
                    href={`/dua/${d.slug}`}
                    className="p-4 rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10"
                  >
                    <div className="font-bold text-sm">{lang === "bn" ? d.titleBn : d.titleEn}</div>
                    <div className="text-xs text-slate-500 mt-1">
                      {lang === "bn" ? d.meaningBn : d.meaningEn}
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {results.hadiths.length > 0 && (
            <section className="space-y-2.5">
              <h2 className="font-bold text-base">📜 Hadith ({results.hadiths.length})</h2>
              <div className="grid grid-cols-1 gap-3">
                {results.hadiths.map((h) => (
                  <Link
                    key={h.id}
                    href="/hadith"
                    className="p-4 rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10"
                  >
                    <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      {h.collection} #{h.hadithNumber} ({h.grade})
                    </div>
                    <div className="text-sm mt-1">{lang === "bn" ? h.bangla : h.english}</div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {results.articles.length > 0 && (
            <section className="space-y-2.5">
              <h2 className="font-bold text-base">📚 Knowledge ({results.articles.length})</h2>
              <div className="grid grid-cols-1 gap-3">
                {results.articles.map((a) => (
                  <Link
                    key={a.id}
                    href={`/islamic-questions/${a.slug}`}
                    className="p-4 rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10"
                  >
                    <div className="font-bold text-sm">
                      {lang === "bn" ? a.questionBn : a.questionEn}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      {lang === "bn" ? a.shortAnswerBn : a.shortAnswerEn}
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {results.dhikr.length > 0 && (
            <section className="space-y-2.5">
              <h2 className="font-bold text-base">📿 Dhikr ({results.dhikr.length})</h2>
              <div className="flex flex-wrap gap-2">
                {results.dhikr.map((d) => (
                  <Link
                    key={d.id}
                    href="/dhikr"
                    className="px-4 py-2 rounded-xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 text-sm font-medium"
                  >
                    {lang === "bn" ? d.titleBn : d.titleEn}
                  </Link>
                ))}
              </div>
            </section>
          )}

          {results.quran.length === 0 &&
            results.duas.length === 0 &&
            results.hadiths.length === 0 &&
            results.articles.length === 0 &&
            results.dhikr.length === 0 && (
              <div className="p-8 rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 text-center text-sm text-slate-500">
                {lang === "bn" ? "কোনো ফলাফল পাওয়া যায়নি।" : "No matching results found."}
              </div>
            )}
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="py-10 text-center text-sm">Loading search...</div>}>
      <SearchContent />
    </Suspense>
  );
}
