"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Search, BookOpen, Bookmark, ArrowRight } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { SURAH_LIST } from "@/lib/services/quran";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, HOME_CRUMB } from "@/lib/seo";

export default function QuranPage() {
  const { lang, t, bookmarks } = useApp();
  const [query, setQuery] = useState("");
  const [filterType, setFilterType] = useState<"all" | "Meccan" | "Madinan" | "bookmarked">("all");
  const [lastRead, setLastRead] = useState<{
    surahNumber: number;
    slug: string;
    nameBn: string;
    nameEn: string;
  } | null>(null);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      const raw = localStorage.getItem("amardeen_last_read");
      if (raw) {
        try {
          setLastRead(JSON.parse(raw));
        } catch {}
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const bookmarkedSurahNumbers = new Set(
    bookmarks.quran.map((k) => Number(k.split(":")[0])).filter((n) => !Number.isNaN(n))
  );

  const q = query.trim().toLowerCase();
  const filtered = SURAH_LIST.filter((s) => {
    const matchesSearch =
      !q ||
      s.nameEnglish.toLowerCase().includes(q) ||
      s.nameBangla.toLowerCase().includes(q) ||
      s.nameArabic.includes(q) ||
      s.meaningBn.toLowerCase().includes(q) ||
      s.meaningEn.toLowerCase().includes(q) ||
      String(s.number) === q;

    if (!matchesSearch) return false;
    if (filterType === "Meccan") return s.revelationType === "Meccan";
    if (filterType === "Madinan") return s.revelationType === "Madinan";
    if (filterType === "bookmarked") return bookmarkedSurahNumbers.has(s.number);
    return true;
  });

  return (
    <div className="space-y-6 animate-fade-up">
      <JsonLd data={breadcrumbJsonLd([HOME_CRUMB, { name: "আল-কুরআন (Quran)", path: "/quran" }])} />
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-emerald-950 dark:text-emerald-50">
            📖 {t.nav.quran} (114 {lang === "bn" ? "সূরা" : "Surahs"})
          </h1>
          <p className="text-sm text-slate-600 dark:text-emerald-100/70">
            {lang === "bn"
              ? "আরবি, বাংলা উচ্চারণ, অনুবাদ, অটো-প্লে ও ভয়েস যাচাইসহ পবিত্র কুরআন"
              : "Read the Holy Quran with Arabic Uthmani script, Bangla pronunciation, translations & voice check"}
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            setFilterType((prev) => (prev === "bookmarked" ? "all" : "bookmarked"))
          }
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
            filterType === "bookmarked"
              ? "bg-amber-500 text-emerald-950"
              : "bg-amber-500/10 text-amber-800 dark:text-amber-300"
          }`}
        >
          <Bookmark className="w-3.5 h-3.5" />
          <span>
            {bookmarks.quran.length} {lang === "bn" ? "বুকমার্ক" : "Bookmarks"}
          </span>
        </button>
      </div>

      {/* Continue Reading */}
      {lastRead && (
        <Link
          href={`/quran/surah/${lastRead.slug}`}
          className="rounded-2xl bg-gradient-to-r from-emerald-800 to-emerald-900 text-white p-4 sm:p-5 flex items-center justify-between gap-4 shadow-md hover:opacity-95 transition-opacity"
        >
          <div className="flex items-center gap-3">
            <BookOpen className="w-6 h-6 text-amber-300" />
            <div>
              <div className="text-xs text-amber-200 font-medium">
                {lang === "bn" ? "পড়া চালিয়ে যান" : "Continue Reading"}
              </div>
              <div className="font-bold text-base">
                {lastRead.surahNumber}. {lang === "bn" ? lastRead.nameBn : lastRead.nameEn}
              </div>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-amber-300" />
        </Link>
      )}

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-emerald-700 dark:text-emerald-400 absolute left-4 top-3.5" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === "bn"
                ? "সূরার নাম (বাংলা, ইংরেজি, আরবি) বা নম্বর দিয়ে খুঁজুন..."
                : "Search Surah by name (Arabic, Bangla, English) or number..."
            }
            className="w-full pl-11 pr-4 py-3 rounded-2xl border border-emerald-900/15 dark:border-emerald-400/20 bg-white dark:bg-[#0d1c16] text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
        </div>
        <div className="flex items-center gap-1.5">
          {(
            [
              { k: "all", bn: "সব", en: "All" },
              { k: "Meccan", bn: "মক্কী", en: "Meccan" },
              { k: "Madinan", bn: "মাদানী", en: "Madinan" },
            ] as const
          ).map((f) => (
            <button
              key={f.k}
              type="button"
              onClick={() => setFilterType(f.k)}
              className={`px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-colors ${
                filterType === f.k
                  ? "bg-emerald-700 text-white"
                  : "bg-white dark:bg-[#0d1c16] border border-emerald-900/10"
              }`}
            >
              {lang === "bn" ? f.bn : f.en}
            </button>
          ))}
        </div>
      </div>

      {/* 114 Surahs Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 p-8 text-center text-sm text-slate-500">
          {lang === "bn" ? "কোনো সূরা পাওয়া যায়নি।" : "No matching Surahs found."}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filtered.map((s) => (
            <Link
              key={s.number}
              href={`/quran/surah/${s.slug}`}
              className="group rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-4 flex items-center justify-between gap-3 shadow-xs hover:shadow-md hover:border-emerald-600/30 transition-all"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold text-sm flex items-center justify-center shrink-0 group-hover:bg-emerald-700 group-hover:text-white transition-colors">
                  {s.number}
                </div>
                <div className="min-w-0">
                  <div className="font-bold text-sm sm:text-base truncate text-emerald-950 dark:text-emerald-50">
                    {lang === "bn" ? s.nameBangla : s.nameEnglish}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-emerald-100/60 truncate">
                    {lang === "bn" ? s.meaningBn : s.meaningEn} • {s.ayahCount}{" "}
                    {lang === "bn" ? "আয়াত" : "Ayahs"} • {s.revelationType}
                  </div>
                </div>
              </div>
              <div className="font-arabic text-xl text-emerald-800 dark:text-emerald-300 shrink-0">
                {s.nameArabic}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
