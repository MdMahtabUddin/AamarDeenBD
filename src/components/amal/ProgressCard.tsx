"use client";

import React, { useEffect, useState } from "react";
import { CheckSquare, Square, Flame, CheckCircle2, ChevronDown, ChevronUp } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";

export const AMAL_ITEMS = [
  { id: "fajr", bn: "ফজর নামাজ", en: "Fajr" },
  { id: "dhuhr", bn: "যোহর নামাজ", en: "Dhuhr" },
  { id: "asr", bn: "আসর নামাজ", en: "Asr" },
  { id: "maghrib", bn: "মাগরিব নামাজ", en: "Maghrib" },
  { id: "isha", bn: "ইশা নামাজ", en: "Isha" },
  { id: "quran", bn: "কুরআন তিলাওয়াত", en: "Quran" },
  { id: "morning_adhkar", bn: "সকালের যিকির", en: "Morning Adhkar" },
  { id: "evening_adhkar", bn: "সন্ধ্যার যিকির", en: "Evening Adhkar" },
  { id: "istighfar", bn: "ইস্তিগফার", en: "Istighfar" },
  { id: "durood", bn: "দরূদ শরীফ", en: "Durood" },
  { id: "charity", bn: "দান-সদকা", en: "Charity" },
];

export function ProgressCard({ compact = false }: { compact?: boolean }) {
  const { lang, t, user } = useApp();
  const [completed, setCompleted] = useState<string[]>([]);
  const [streak, setStreak] = useState(0);
  const [showAll, setShowAll] = useState(!compact);
  const todayKey = new Date().toISOString().slice(0, 10);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      const saved = localStorage.getItem(`amardeen_amal_${todayKey}`);
      if (saved) {
        try {
          setCompleted(JSON.parse(saved));
        } catch {}
      }

      let s = 0;
      for (let i = 0; i < 30; i++) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const k = d.toISOString().slice(0, 10);
        const raw = localStorage.getItem(`amardeen_amal_${k}`);
        if (raw) {
          try {
            const arr = JSON.parse(raw);
            if (Array.isArray(arr) && arr.length > 0) s++;
            else if (i > 0) break;
          } catch {
            break;
          }
        } else if (i > 0) {
          break;
        }
      }
      setStreak(s);
    });
    return () => {
      active = false;
    };
  }, [todayKey]);

  const toggleItem = async (id: string) => {
    const next = completed.includes(id)
      ? completed.filter((x) => x !== id)
      : [...completed, id];
    setCompleted(next);
    localStorage.setItem(`amardeen_amal_${todayKey}`, JSON.stringify(next));
    if (next.length > 0 && streak === 0) setStreak(1);

    if (user) {
      try {
        await fetch("/api/user/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type: "amal", dateKey: todayKey, completed: next }),
        });
      } catch {}
    }
  };

  const pct = Math.round((completed.length / AMAL_ITEMS.length) * 100);
  const remainingItems = AMAL_ITEMS.filter((item) => !completed.includes(item.id));
  const displayed = showAll ? AMAL_ITEMS : AMAL_ITEMS.slice(0, 6);

  return (
    <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-5 sm:p-6 shadow-xs space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="font-bold text-lg text-emerald-950 dark:text-emerald-50">
            ✅ {t.home.dailyAmal}
          </h3>
          <p className="text-xs text-slate-500 dark:text-emerald-100/65">
            {lang === "bn"
              ? `আজকের আমল — ${pct}% ${t.home.complete} (${completed.length}/${AMAL_ITEMS.length}টি সম্পন্ন)`
              : `Today's Amal — ${pct}% ${t.home.complete} (${completed.length}/${AMAL_ITEMS.length} completed)`}
          </p>
        </div>

        {streak > 0 && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300 text-xs font-semibold">
            <Flame className="w-3.5 h-3.5" />
            <span>
              {streak} {t.home.dayStreak}
            </span>
          </div>
        )}
      </div>

      <div className="h-2 rounded-full bg-emerald-900/10 dark:bg-emerald-400/10 overflow-hidden">
        <div
          className="h-full bg-emerald-600 dark:bg-emerald-400 transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Clear instruction / status for reaching 100% */}
      {pct === 100 ? (
        <div className="px-3.5 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs font-semibold text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>
            {lang === "bn"
              ? "মাশাআল্লাহ! আজকের ১১টি আমলের সবগুলোই (১০০%) সম্পন্ন হয়েছে।"
              : "MashaAllah! All 11 daily deeds are 100% complete."}
          </span>
        </div>
      ) : (
        <div className="px-3.5 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
          <span className="font-bold">
            {lang === "bn" ? "১০০% পূর্ণ করতে করণীয়:" : "To reach 100%:"}
          </span>{" "}
          {lang === "bn"
            ? `তালিকার সবগুলো (${AMAL_ITEMS.length}টি) আমল সম্পন্ন করুন — আরও ${remainingItems.length}টি বাকি (${remainingItems
                .slice(0, 3)
                .map((i) => i.bn)
                .join(", ")}${remainingItems.length > 3 ? " ইত্যাদি" : ""})।`
            : `Complete all ${AMAL_ITEMS.length} deeds (${remainingItems.length} remaining: ${remainingItems
                .slice(0, 3)
                .map((i) => i.en)
                .join(", ")}${remainingItems.length > 3 ? ", etc." : ""}).`}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {displayed.map((item) => {
          const done = completed.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleItem(item.id)}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-left text-sm transition-colors ${
                done
                  ? "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-600/30 text-emerald-900 dark:text-emerald-200 font-medium"
                  : "border-emerald-900/10 dark:border-emerald-400/10 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/30"
              }`}
            >
              {done ? (
                <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <Square className="w-4 h-4 text-slate-400 shrink-0" />
              )}
              <span>{lang === "bn" ? item.bn : item.en}</span>
            </button>
          );
        })}
      </div>

      {compact && (
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          className="w-full py-2 rounded-xl border border-emerald-900/10 dark:border-emerald-400/15 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 text-xs font-semibold text-emerald-800 dark:text-emerald-300 flex items-center justify-center gap-1.5 transition-colors"
        >
          {showAll ? (
            <>
              <ChevronUp className="w-4 h-4" />
              <span>{lang === "bn" ? "সংক্ষিপ্ত তালিকা দেখুন" : "Show Less"}</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-4 h-4" />
              <span>
                {lang === "bn"
                  ? `বাকি ${AMAL_ITEMS.length - 6}টি আমলসহ সবগুলো (${AMAL_ITEMS.length}টি) দেখুন`
                  : `Show all ${AMAL_ITEMS.length} deeds to reach 100%`}
              </span>
            </>
          )}
        </button>
      )}
    </div>
  );
}
