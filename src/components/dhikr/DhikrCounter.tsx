"use client";

import React, { useEffect, useState } from "react";
import { RotateCcw, Plus } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";

export const DHIKR_PRESETS = [
  { id: "subhanallah", ar: "سُبْحَانَ اللَّهِ", bn: "সুবহানাল্লাহ", en: "SubhanAllah" },
  { id: "alhamdulillah", ar: "الْحَمْدُ لِلَّهِ", bn: "আলহামদুলিল্লাহ", en: "Alhamdulillah" },
  { id: "allahuakbar", ar: "اللَّهُ أَكْبَرُ", bn: "আল্লাহু আকবার", en: "Allahu Akbar" },
  { id: "astaghfirullah", ar: "أَسْتَغْفِرُ اللَّهَ", bn: "আস্তাগফিরুল্লাহ", en: "Astaghfirullah" },
  { id: "lailahaillallah", ar: "لَا إِلَهَ إِلَّا اللَّهُ", bn: "লা ইলাহা ইল্লাল্লাহ", en: "La ilaha illallah" },
  { id: "durood", ar: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ", bn: "দরূদ শরীফ", en: "Durood" },
];

export function DhikrCounter({ compact = false }: { compact?: boolean }) {
  const { lang, t, user } = useApp();
  const [selectedId, setSelectedId] = useState("subhanallah");
  const [target, setTarget] = useState(100);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [totalAllTime, setTotalAllTime] = useState(0);

  const todayKey = new Date().toISOString().slice(0, 10);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      const saved = localStorage.getItem(`amardeen_dhikr_${todayKey}`);
      if (saved) {
        try {
          setCounts(JSON.parse(saved));
        } catch {}
      }
      const savedTotal = Number(localStorage.getItem("amardeen_dhikr_total") || "0");
      setTotalAllTime(savedTotal);
    });
    return () => {
      active = false;
    };
  }, [todayKey]);

  const currentCount = counts[selectedId] || 0;
  const activeDhikr = DHIKR_PRESETS.find((d) => d.id === selectedId) || DHIKR_PRESETS[0];

  const syncToServer = async (id: string, nextVal: number) => {
    if (!user) return;
    try {
      await fetch("/api/user/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "dhikr", dateKey: todayKey, dhikrId: id, count: nextVal }),
      });
    } catch {}
  };

  const increment = () => {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(18);
    }
    const nextVal = currentCount + 1;
    const updated = { ...counts, [selectedId]: nextVal };
    setCounts(updated);
    localStorage.setItem(`amardeen_dhikr_${todayKey}`, JSON.stringify(updated));

    const nextTotal = totalAllTime + 1;
    setTotalAllTime(nextTotal);
    localStorage.setItem("amardeen_dhikr_total", String(nextTotal));
    syncToServer(selectedId, nextVal);
  };

  const reset = () => {
    const updated = { ...counts, [selectedId]: 0 };
    setCounts(updated);
    localStorage.setItem(`amardeen_dhikr_${todayKey}`, JSON.stringify(updated));
    syncToServer(selectedId, 0);
  };

  const todaySum = Object.values(counts).reduce((a, b) => a + b, 0);
  const pct = Math.min(100, Math.round((currentCount / target) * 100));

  return (
    <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-5 sm:p-6 shadow-xs space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-lg text-emerald-950 dark:text-emerald-50">
          📿 {t.home.dhikrCounter}
        </h3>
        <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-semibold">
          {lang === "bn" ? `আজ: ${todaySum}` : `Today: ${todaySum}`}
        </span>
      </div>

      {/* Dhikr Selector */}
      <div className="flex flex-wrap gap-1.5">
        {DHIKR_PRESETS.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => setSelectedId(d.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
              selectedId === d.id
                ? "bg-emerald-700 text-white"
                : "bg-emerald-50/70 dark:bg-emerald-950/40 text-slate-700 dark:text-emerald-100/80 hover:bg-emerald-100 dark:hover:bg-emerald-900/50"
            }`}
          >
            {lang === "bn" ? d.bn : d.en}
          </button>
        ))}
      </div>

      {/* Active Display */}
      <div className="text-center py-4 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/30 border border-emerald-900/5 space-y-2">
        <div className="font-arabic text-3xl text-emerald-900 dark:text-emerald-200">
          {activeDhikr.ar}
        </div>
        <div className="text-3xl font-mono font-bold text-emerald-800 dark:text-emerald-300">
          {currentCount} <span className="text-base font-normal opacity-60">/ {target}</span>
        </div>
        <div className="max-w-xs mx-auto h-2 rounded-full bg-emerald-900/10 dark:bg-emerald-400/10 overflow-hidden">
          <div
            className="h-full bg-emerald-600 dark:bg-emerald-400 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={increment}
          className="flex-1 py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 active:scale-[0.99] text-white font-bold text-base flex items-center justify-center gap-2 transition-all shadow-sm"
        >
          <Plus className="w-5 h-5" />
          <span>+1</span>
        </button>
        <button
          type="button"
          onClick={reset}
          className="px-4 py-3.5 rounded-2xl border border-emerald-900/15 dark:border-emerald-400/20 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-sm font-medium flex items-center gap-1.5"
        >
          <RotateCcw className="w-4 h-4" />
          <span>{t.common.reset}</span>
        </button>
      </div>

      {/* Target presets */}
      {!compact && (
        <div className="flex items-center justify-between flex-wrap gap-2 pt-2 border-t border-emerald-900/10 dark:border-emerald-400/10 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500">{lang === "bn" ? "লক্ষ্য:" : "Target:"}</span>
            {[33, 100, 300, 1000].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setTarget(val)}
                className={`px-2.5 py-1 rounded-lg font-medium ${
                  target === val
                    ? "bg-amber-500 text-emerald-950 font-bold"
                    : "bg-emerald-50 dark:bg-emerald-950/40"
                }`}
              >
                {val}
              </button>
            ))}
          </div>
          <div className="text-slate-500 dark:text-emerald-100/65">
            {lang === "bn" ? `মোট যিকির: ${totalAllTime}` : `Total Count: ${totalAllTime}`}
          </div>
        </div>
      )}
    </div>
  );
}
