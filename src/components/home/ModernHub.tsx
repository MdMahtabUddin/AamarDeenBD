"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Compass, Calculator, MapPin, Sparkles, RefreshCw, ArrowUpRight } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { VERIFIED_HADITHS } from "@/lib/services/hadith";

const CARDS = [
  { href: "/mosques", icon: MapPin, bn: "নিকটস্থ মসজিদ", en: "Nearby Mosques", subBn: "GPS দিয়ে সবচেয়ে কাছের মসজিদ", subEn: "Closest mosque by GPS", cls: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300" },
  { href: "/qibla", icon: Compass, bn: "কিবলা কম্পাস", en: "Qibla Compass", subBn: "সঠিক কিবলার দিক খুঁজুন", subEn: "Find the exact Qibla direction", cls: "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300" },
  { href: "/zakat-calculator", icon: Calculator, bn: "যাকাত ক্যালকুলেটর", en: "Zakat Calculator", subBn: "সহজে যাকাত হিসাব করুন", subEn: "Calculate Zakat easily", cls: "bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300" },
  { href: "/ask-ai", icon: Sparkles, bn: "আমার দ্বীন AI", en: "Ask AmarDeen AI", subBn: "ইসলামিক প্রশ্নের উত্তর পান", subEn: "Answers to Islamic questions", cls: "bg-violet-50 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300" },
];

export function ModernHub() {
  const { lang } = useApp();
  const [hadithIdx, setHadithIdx] = useState(0);


  const hadith = VERIFIED_HADITHS[hadithIdx % VERIFIED_HADITHS.length];

  return (
    <section className="space-y-4">
      {/* Premium feature cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {CARDS.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="group rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-4 sm:p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md hover:border-emerald-600/30"
          >
            <div className="relative space-y-2">
              <span className={`inline-grid h-10 w-10 place-items-center rounded-2xl ${c.cls}`}>
                <c.icon className="h-5 w-5" />
              </span>
              <div className="font-bold text-sm sm:text-base text-emerald-950 dark:text-emerald-50 flex items-center gap-1">
                {lang === "bn" ? c.bn : c.en}
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <div className="text-[11px] sm:text-xs text-slate-500 dark:text-emerald-100/65">{lang === "bn" ? c.subBn : c.subEn}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Random hadith */}
      <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-5 sm:p-6 shadow-xs space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-bold text-lg text-emerald-950 dark:text-emerald-50">
            📜 {lang === "bn" ? "একটি হাদিস পড়ুন" : "Read a Hadith"}
          </h3>
          <button
            type="button"
            onClick={() => setHadithIdx((i) => i + 1 + Math.floor(Math.random() * 3))}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-700 text-white text-xs font-bold shadow-sm transition-all hover:bg-emerald-800 active:scale-95"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            {lang === "bn" ? "আরেকটি" : "Another"}
          </button>
        </div>
        <p className="font-arabic text-xl sm:text-2xl leading-loose text-right text-emerald-950 dark:text-emerald-50">
          {hadith.arabic}
        </p>
        <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-emerald-100/90">
          {lang === "bn" ? hadith.bangla : hadith.english}
        </p>
        <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
          {lang === "bn" ? hadith.collectionBn : hadith.collection} • #{hadith.hadithNumber}
        </p>
      </div>
    </section>
  );
}
