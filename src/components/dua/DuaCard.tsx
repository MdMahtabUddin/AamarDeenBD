"use client";

import React, { useState } from "react";
import { Bookmark, Copy, Check, Share2, Flag } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { DuaItem } from "@/lib/types";

export function DuaCard({ dua }: { dua: DuaItem }) {
  const { lang, t, toggleBookmark, isBookmarked, openReportModal } = useApp();
  const [copied, setCopied] = useState(false);
  const saved = isBookmarked("dua", dua.id);

  const handleCopy = async () => {
    const text = `${dua.titleBn}\n${dua.arabic}\n${dua.transliterationBn}\n${dua.meaningBn}\n(${dua.reference})`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleShare = async () => {
    const text = `${lang === "bn" ? dua.titleBn : dua.titleEn}\n${dua.arabic}\n${lang === "bn" ? dua.meaningBn : dua.meaningEn} — ${dua.reference}`;
    if (navigator.share) {
      await navigator.share({ title: dua.titleEn, text }).catch(() => {});
    } else {
      await handleCopy();
    }
  };

  return (
    <div className="rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-5 sm:p-6 shadow-xs space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-medium mb-1.5">
            {lang === "bn" ? dua.categoryBn : dua.category}
          </span>
          <h3 className="font-bold text-base sm:text-lg text-emerald-950 dark:text-emerald-50">
            {lang === "bn" ? dua.titleBn : dua.titleEn}
          </h3>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => toggleBookmark("dua", dua.id)}
            className={`p-2 rounded-xl transition-colors ${
              saved ? "text-amber-600 bg-amber-500/10" : "hover:bg-emerald-50 dark:hover:bg-emerald-950/60"
            }`}
            title={t.common.bookmark}
          >
            <Bookmark className="w-4 h-4" fill={saved ? "currentColor" : "none"} />
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="p-2 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-950/60"
            title={t.common.copy}
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="p-2 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-950/60"
            title={t.common.share}
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <p className="font-arabic text-2xl sm:text-3xl leading-loose text-right text-emerald-950 dark:text-emerald-50 bg-emerald-50/40 dark:bg-emerald-950/30 p-4 rounded-xl">
        {dua.arabic}
      </p>

      <div className="space-y-2 text-sm">
        <p className="text-emerald-800 dark:text-emerald-300 font-medium">
          <span className="text-xs uppercase tracking-wider opacity-70 mr-1.5">
            {lang === "bn" ? "উচ্চারণ:" : "Pronunciation:"}
          </span>
          {dua.transliterationBn}
        </p>
        <p className="text-slate-700 dark:text-emerald-100/90 leading-relaxed">
          {lang === "bn" ? dua.meaningBn : dua.meaningEn}
        </p>
      </div>

      <div className="pt-3 border-t border-emerald-900/10 dark:border-emerald-400/10 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-emerald-100/65">
        <div>
          <span className="font-semibold text-emerald-700 dark:text-emerald-400">
            {lang === "bn" ? "রেফারেন্স:" : "Reference:"}
          </span>{" "}
          {dua.reference} • {lang === "bn" ? dua.whenToReadBn : dua.whenToReadEn}
        </div>
        <button
          type="button"
          onClick={() => openReportModal(`Dua: ${dua.titleEn}`)}
          className="inline-flex items-center gap-1 hover:text-amber-600"
        >
          <Flag className="w-3 h-3" />
          <span>{t.common.reportIncorrect}</span>
        </button>
      </div>
    </div>
  );
}
