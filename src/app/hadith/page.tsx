"use client";

import React, { useState } from "react";
import { Search, ShieldAlert } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { HADITH_CATEGORIES, VERIFIED_HADITHS } from "@/lib/services/hadith";
import { HadithCard } from "@/components/hadith/HadithCard";

export default function HadithPage() {
  const { lang, t } = useApp();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const q = query.trim().toLowerCase();
  const filtered = VERIFIED_HADITHS.filter((h) => {
    const catMatch = category === "all" || h.category === category;
    const textMatch =
      !q ||
      h.bangla.toLowerCase().includes(q) ||
      h.english.toLowerCase().includes(q) ||
      h.collection.toLowerCase().includes(q) ||
      h.categoryBn.toLowerCase().includes(q);
    return catMatch && textMatch;
  });

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-emerald-950 dark:text-emerald-50">
            📜 {t.nav.hadith}
          </h1>
          <p className="text-sm text-slate-600 dark:text-emerald-100/70">
            {lang === "bn"
              ? "নির্ভরযোগ্য সনদ ও তাহকীকসহ সংকলিত সহীহ হাদিস"
              : "Verified Hadith from authentic collections with explicit grading"}
          </p>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-xs text-emerald-800 dark:text-emerald-300 font-medium">
          <ShieldAlert className="w-4 h-4" />
          <span>{lang === "bn" ? "সহীহ ও যাচাইকৃত সূত্র" : "Verified Sources & Grades"}</span>
        </div>
      </div>

      <div className="relative">
        <Search className="w-4 h-4 text-emerald-700 dark:text-emerald-400 absolute left-4 top-3.5" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={lang === "bn" ? "হাদিস বা গ্রন্থের নাম দিয়ে খুঁজুন..." : "Search Hadith or collection..."}
          className="w-full pl-11 pr-4 py-3 rounded-2xl border border-emerald-900/15 dark:border-emerald-400/20 bg-white dark:bg-[#0d1c16] text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCategory("all")}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
            category === "all"
              ? "bg-emerald-700 text-white"
              : "bg-white dark:bg-[#0d1c16] border border-emerald-900/10"
          }`}
        >
          {lang === "bn" ? "সকল হাদিস" : "All"}
        </button>
        {HADITH_CATEGORIES.map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={() => setCategory(c.key)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              category === c.key
                ? "bg-emerald-700 text-white"
                : "bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15"
            }`}
          >
            {lang === "bn" ? c.bn : c.key}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 p-8 text-center text-sm text-slate-500">
            {lang === "bn" ? "এই বিভাগে কোনো হাদিস পাওয়া যায়নি।" : "No verified Hadith found for this filter."}
          </div>
        ) : (
          filtered.map((h) => <HadithCard key={h.id} hadith={h} />)
        )}
      </div>
    </div>
  );
}
