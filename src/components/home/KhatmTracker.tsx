"use client";

import React, { useEffect, useState } from "react";
import { BookOpenCheck, RotateCcw } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";

const KEY = "amardeen_khatm_juz";

export function KhatmTracker() {
  const { lang } = useApp();
  const [done, setDone] = useState<number[]>([]);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const saved = JSON.parse(localStorage.getItem(KEY) || "[]");
        if (Array.isArray(saved)) setDone(saved.filter((n) => n >= 1 && n <= 30));
      } catch {}
    });
  }, []);

  const toggle = (juz: number) => {
    const next = done.includes(juz) ? done.filter((j) => j !== juz) : [...done, juz].sort((a, b) => a - b);
    setDone(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  };

  const pct = Math.round((done.length / 30) * 100);

  return (
    <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-5 sm:p-6 shadow-xs space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="font-bold text-lg text-emerald-950 dark:text-emerald-50 flex items-center gap-2">
            <BookOpenCheck className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
            {lang === "bn" ? "কুরআন খতম ট্র্যাকার" : "Quran Khatm Tracker"}
          </h3>
          <p className="text-xs text-slate-500 dark:text-emerald-100/65">
            {lang === "bn"
              ? `${done.length}/৩০ পারা সম্পন্ন — ${pct}%`
              : `${done.length}/30 Juz complete — ${pct}%`}
          </p>
        </div>
        {done.length > 0 && (
          <button
            type="button"
            onClick={() => { setDone([]); localStorage.removeItem(KEY); }}
            className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {lang === "bn" ? "রিসেট" : "Reset"}
          </button>
        )}
      </div>
      <div className="h-2 rounded-full bg-emerald-900/10 dark:bg-emerald-400/10 overflow-hidden">
        <div className="h-full bg-gradient-to-r from-emerald-700 to-amber-500 transition-all duration-300" style={{ width: `${pct}%` }} />
      </div>
      <div className="grid grid-cols-6 sm:grid-cols-10 gap-1.5">
        {Array.from({ length: 30 }, (_, i) => i + 1).map((juz) => (
          <button
            key={juz}
            type="button"
            onClick={() => toggle(juz)}
            title={lang === "bn" ? `পারা ${juz}` : `Juz ${juz}`}
            className={`py-1.5 rounded-lg text-xs font-bold transition-colors ${
              done.includes(juz)
                ? "bg-emerald-700 text-white"
                : "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60"
            }`}
          >
            {juz}
          </button>
        ))}
      </div>
      {pct === 100 && (
        <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
          {lang === "bn" ? "মাশাআল্লাহ! পুরো কুরআন খতম সম্পন্ন হয়েছে।" : "MashaAllah! Full Quran Khatm complete."}
        </p>
      )}
    </div>
  );
}
