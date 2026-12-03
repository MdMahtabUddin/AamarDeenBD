"use client";

import React, { useState } from "react";
import { Search, Copy, Check, Sparkles } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { ASMA_UL_HUSNA } from "@/lib/services/names";

export default function NamesOfAllahPage() {
  const { lang } = useApp();
  const [query, setQuery] = useState("");
  const [copiedNum, setCopiedNum] = useState<number | null>(null);

  const q = query.trim().toLowerCase();
  const filtered = ASMA_UL_HUSNA.filter(
    (n) =>
      !q ||
      n.transliteration.toLowerCase().includes(q) ||
      n.banglaPron.toLowerCase().includes(q) ||
      n.meaningBn.toLowerCase().includes(q) ||
      n.meaningEn.toLowerCase().includes(q) ||
      n.arabic.includes(q) ||
      String(n.number) === q
  );

  const copyName = async (n: (typeof ASMA_UL_HUSNA)[number]) => {
    await navigator.clipboard.writeText(
      `${n.number}. ${n.arabic} — ${n.banglaPron} (${n.meaningBn} / ${n.meaningEn})`
    );
    setCopiedNum(n.number);
    setTimeout(() => setCopiedNum(null), 1500);
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="rounded-3xl bg-gradient-to-br from-emerald-800 to-emerald-950 text-white p-6 sm:p-8 shadow-lg">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300 mb-2">
          <Sparkles className="w-4 h-4" />
          <span>Asma ul-Husna</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold">
          {lang === "bn" ? "আল্লাহর ৯৯টি গুণবাচক নাম (আসমাউল হুসনা)" : "99 Names of Allah (Asma ul-Husna)"}
        </h1>
        <p className="text-sm text-emerald-100/80 mt-1">
          {lang === "bn"
            ? "আরবি, বাংলা উচ্চারণ ও অর্থসহ আল্লাহর সুন্দর নামসমূহ মুখস্থ ও আমল করুন"
            : "Reflect upon and memorize the 99 Beautiful Names of Allah with Bangla & English meanings"}
        </p>
      </div>

      <div className="relative">
        <Search className="w-4 h-4 text-emerald-700 dark:text-emerald-400 absolute left-4 top-3.5" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            lang === "bn"
              ? "নাম বা অর্থ দিয়ে খুঁজুন (যেমন: রহমান, শান্তি, Mercy)..."
              : "Search by name, meaning, or number..."
          }
          className="w-full pl-11 pr-4 py-3 rounded-2xl border border-emerald-900/15 dark:border-emerald-400/20 bg-white dark:bg-[#0d1c16] text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((n) => (
          <div
            key={n.number}
            className="group rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-5 shadow-xs hover:shadow-md hover:border-emerald-600/30 transition-all flex flex-col justify-between gap-3"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-bold flex items-center justify-center">
                {n.number}
              </span>
              <button
                type="button"
                onClick={() => copyName(n)}
                className="p-1.5 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-slate-400 hover:text-emerald-700"
                title="Copy"
              >
                {copiedNum === n.number ? (
                  <Check className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="text-center py-2">
              <div className="font-arabic text-4xl text-emerald-900 dark:text-emerald-200 mb-2">
                {n.arabic}
              </div>
              <div className="font-bold text-base text-emerald-950 dark:text-emerald-50">
                {lang === "bn" ? n.banglaPron : n.transliteration}
              </div>
              <div className="text-xs text-slate-500 dark:text-emerald-100/60">
                {lang === "bn" ? n.transliteration : n.banglaPron}
              </div>
            </div>

            <div className="pt-2.5 border-t border-emerald-900/10 dark:border-emerald-400/10 text-center text-xs sm:text-sm">
              <div className="font-medium text-emerald-800 dark:text-emerald-300">
                {lang === "bn" ? n.meaningBn : n.meaningEn}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
