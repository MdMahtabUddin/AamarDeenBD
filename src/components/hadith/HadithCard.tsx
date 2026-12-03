"use client";

import React, { useState } from "react";
import { Bookmark, Share2, Check, Flag, ShieldCheck } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { HadithItem } from "@/lib/types";

export function HadithCard({ hadith }: { hadith: HadithItem }) {
  const { lang, t, toggleBookmark, isBookmarked, openReportModal } = useApp();
  const [shared, setShared] = useState(false);
  const saved = isBookmarked("hadith", hadith.id);

  const handleShare = async () => {
    const text = `${lang === "bn" ? hadith.bangla : hadith.english}\n— ${hadith.collection} #${hadith.hadithNumber} (${hadith.grade})`;
    if (navigator.share) {
      await navigator.share({ title: hadith.collection, text }).catch(() => {});
    } else {
      await navigator.clipboard.writeText(text);
      setShared(true);
      setTimeout(() => setShared(false), 1800);
    }
  };

  return (
    <div className="rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-5 sm:p-6 shadow-xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-medium">
            {lang === "bn" ? hadith.categoryBn : hadith.category}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-800 dark:text-amber-300 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            {hadith.grade}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => toggleBookmark("hadith", hadith.id)}
            className={`p-2 rounded-xl transition-colors ${
              saved ? "text-amber-600 bg-amber-500/10" : "hover:bg-emerald-50 dark:hover:bg-emerald-950/60"
            }`}
            title={t.common.bookmark}
          >
            <Bookmark className="w-4 h-4" fill={saved ? "currentColor" : "none"} />
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="p-2 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-950/60"
            title={t.common.share}
          >
            {shared ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <p className="font-arabic text-xl sm:text-2xl leading-loose text-right text-emerald-950 dark:text-emerald-50">
        {hadith.arabic}
      </p>

      <div className="space-y-2 text-sm">
        <p className="text-slate-800 dark:text-emerald-50/90 leading-relaxed font-medium">
          {hadith.bangla}
        </p>
        <p className="text-slate-500 dark:text-emerald-100/70 leading-relaxed">
          {hadith.english}
        </p>
      </div>

      <div className="pt-3 border-t border-emerald-900/10 dark:border-emerald-400/10 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-emerald-100/65">
        <div>
          <span className="font-semibold text-emerald-700 dark:text-emerald-400">
            {lang === "bn" ? hadith.collectionBn : hadith.collection}
          </span>{" "}
          • {hadith.book} • #{hadith.hadithNumber}
        </div>
        <button
          type="button"
          onClick={() => openReportModal(`Hadith: ${hadith.collection} #${hadith.hadithNumber}`)}
          className="inline-flex items-center gap-1 hover:text-amber-600"
        >
          <Flag className="w-3 h-3" />
          <span>{t.common.reportIncorrect}</span>
        </button>
      </div>
    </div>
  );
}
