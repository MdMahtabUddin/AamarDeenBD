"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { KNOWLEDGE_ARTICLES } from "@/lib/services/knowledge";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, HOME_CRUMB } from "@/lib/seo";

export default function IslamicQuestionsPage() {
  const { lang, t } = useApp();
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const filtered = KNOWLEDGE_ARTICLES.filter(
    (a) =>
      !q ||
      a.questionBn.toLowerCase().includes(q) ||
      a.questionEn.toLowerCase().includes(q) ||
      a.shortAnswerBn.toLowerCase().includes(q) ||
      a.shortAnswerEn.toLowerCase().includes(q)
  );

  return (
    <div className="space-y-6 animate-fade-up">
      <JsonLd data={breadcrumbJsonLd([HOME_CRUMB, { name: "ইসলামিক প্রশ্নোত্তর", path: "/islamic-questions" }])} />
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-emerald-950 dark:text-emerald-50">
          📚 {t.nav.knowledge}
        </h1>
        <p className="text-sm text-slate-600 dark:text-emerald-100/70">
          {lang === "bn"
            ? "কুরআন, হাদিস ও নির্ভরযোগ্য ফিকহ গ্রন্থের আলোকে দৈনন্দিন মাসআলা-মাসায়েল"
            : "Well-referenced Islamic Q&A with Quran, Hadith, and Madhhab perspectives"}
        </p>
      </div>

      <div className="relative">
        <Search className="w-4 h-4 text-emerald-700 dark:text-emerald-400 absolute left-4 top-3.5" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={lang === "bn" ? "মাসআলা খুঁজুন (যেমন: নামাজ, ওযু, যাকাত)..." : "Search Islamic questions..."}
          className="w-full pl-11 pr-4 py-3 rounded-2xl border border-emerald-900/15 dark:border-emerald-400/20 bg-white dark:bg-[#0d1c16] text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((art) => (
          <Link
            key={art.id}
            href={`/islamic-questions/${art.slug}`}
            className="rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-3"
          >
            <div className="space-y-2">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
                {art.category}
              </span>
              <h2 className="font-bold text-base sm:text-lg text-emerald-950 dark:text-emerald-50">
                {lang === "bn" ? art.questionBn : art.questionEn}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-emerald-100/75 line-clamp-3">
                {lang === "bn" ? art.shortAnswerBn : art.shortAnswerEn}
              </p>
            </div>
            <div className="flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 pt-2">
              <span>{lang === "bn" ? "বিস্তারিত পড়ুন" : "Read Full Answer"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
