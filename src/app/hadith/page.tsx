"use client";

import React, { useEffect, useState } from "react";
import { Search, ShieldAlert } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { HADITH_CATEGORIES, VERIFIED_HADITHS } from "@/lib/services/hadith";
import { HadithCard } from "@/components/hadith/HadithCard";
import { HadithItem } from "@/lib/types";

const API_BOOKS = [
  { key: "curated", en: "Selected", bn: "নির্বাচিত" },
  { key: "bukhari", en: "Bukhari", bn: "বুখারী" },
  { key: "muslim", en: "Muslim", bn: "মুসলিম" },
  { key: "abudawud", en: "Abu Dawud", bn: "আবু দাউদ" },
  { key: "tirmidhi", en: "Tirmidhi", bn: "তিরমিযী" },
  { key: "nasai", en: "Nasa'i", bn: "নাসায়ী" },
  { key: "ibnmajah", en: "Ibn Majah", bn: "ইবনে মাজাহ" },
  { key: "malik", en: "Malik", bn: "মালিক" },
  { key: "nawawi", en: "Nawawi 40", bn: "নববী ৪০" },
];

export default function HadithPage() {
  const { lang, t } = useApp();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [book, setBook] = useState("curated");
  const [section, setSection] = useState(1);
  const [apiHadiths, setApiHadiths] = useState<HadithItem[]>([]);
  const [sectionName, setSectionName] = useState("");
  const [apiLoading, setApiLoading] = useState(false);

  useEffect(() => {
    if (book === "curated") return;
    let active = true;
    fetch(`/api/hadith?book=${book}&section=${section}`)
      .then((r) => r.json())
      .then((d) => {
        if (!active) return;
        setApiHadiths(d.hadiths || []);
        setSectionName(d.sectionName || "");
      })
      .catch(() => active && setApiHadiths([]))
      .finally(() => active && setApiLoading(false));
    return () => {
      active = false;
    };
  }, [book, section]);

  const q = query.trim().toLowerCase();
  const sourceHadiths = book === "curated" ? VERIFIED_HADITHS : apiHadiths;
  const filtered = sourceHadiths.filter((h) => {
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

      {/* Full hadith books from open API (same design) */}
      <div className="flex flex-wrap gap-2">
        {API_BOOKS.map((b) => (
          <button
            key={b.key}
            type="button"
            onClick={() => {
              setBook(b.key);
              setApiLoading(b.key !== "curated");
              setSection(1);
              setCategory("all");
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              book === b.key
                ? "bg-emerald-700 text-white"
                : "bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-900/10 dark:border-emerald-400/15 text-emerald-800 dark:text-emerald-300"
            }`}
          >
            {lang === "bn" ? b.bn : b.en}
          </button>
        ))}
      </div>

      {book !== "curated" && (
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <button
            type="button"
            disabled={section <= 1 || apiLoading}
            onClick={() => { setApiLoading(true); setSection((v) => Math.max(1, v - 1)); }}
            className="px-3 py-1.5 rounded-full bg-white dark:bg-[#0d1c16] border border-emerald-900/10 text-xs font-semibold disabled:opacity-40"
          >
            {lang === "bn" ? "আগের অধ্যায়" : "Previous Chapter"}
          </button>
          <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
            {lang === "bn" ? "অধ্যায়" : "Chapter"} {section}
            {sectionName ? ` — ${sectionName}` : ""}
          </span>
          <button
            type="button"
            disabled={apiLoading}
            onClick={() => { setApiLoading(true); setSection((v) => v + 1); }}
            className="px-3 py-1.5 rounded-full bg-emerald-700 text-white text-xs font-semibold disabled:opacity-40"
          >
            {lang === "bn" ? "পরের অধ্যায়" : "Next Chapter"}
          </button>
          {apiLoading && (
            <span className="text-xs text-slate-500">{lang === "bn" ? "লোড হচ্ছে..." : "Loading..."}</span>
          )}
        </div>
      )}

      {book === "curated" && (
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
      )}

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
