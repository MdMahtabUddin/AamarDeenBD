"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";

// Upcoming Islamic events from the calculated Hijri calendar (moon sighting may shift by a day).
const EVENTS = [
  { month: 1, day: 1, bn: "হিজরি নববর্ষ", en: "Islamic New Year" },
  { month: 1, day: 10, bn: "আশুরা", en: "Ashura" },
  { month: 7, day: 27, bn: "শবে মেরাজ", en: "Isra & Mi'raj" },
  { month: 8, day: 15, bn: "শবে বরাত", en: "Mid-Sha'ban" },
  { month: 9, day: 1, bn: "রমজান শুরু", en: "Ramadan Begins" },
  { month: 9, day: 27, bn: "শবে কদর (সম্ভাব্য)", en: "Laylatul Qadr (expected)" },
  { month: 10, day: 1, bn: "ঈদুল ফিতর", en: "Eid al-Fitr" },
  { month: 12, day: 9, bn: "আরাফার দিন", en: "Day of Arafah" },
  { month: 12, day: 10, bn: "ঈদুল আযহা", en: "Eid al-Adha" },
];

function hijriParts(date: Date) {
  const parts = new Intl.DateTimeFormat("en-u-ca-islamic", {
    day: "numeric", month: "numeric", year: "numeric",
  }).formatToParts(date);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value || 0);
  return { day: get("day"), month: get("month"), year: get("year") };
}

export function IslamicEvents() {
  const { lang } = useApp();

  const upcoming = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const found: Array<{ bn: string; en: string; date: Date; days: number }> = [];
    for (let offset = 0; offset < 400 && found.length < 4; offset++) {
      const d = new Date(today);
      d.setDate(d.getDate() + offset);
      const h = hijriParts(d);
      const ev = EVENTS.find((e) => e.month === h.month && e.day === h.day);
      if (ev) found.push({ ...ev, date: d, days: offset });
    }
    return found;
  }, []);

  return (
    <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-5 sm:p-6 shadow-xs space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-bold text-lg text-emerald-950 dark:text-emerald-50 flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
          {lang === "bn" ? "আসন্ন ইসলামিক দিবস" : "Upcoming Islamic Days"}
        </h3>
        <Link href="/islamic-calendar" className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline">
          {lang === "bn" ? "ক্যালেন্ডার" : "Calendar"}
        </Link>
      </div>
      <div className="space-y-2">
        {upcoming.map((ev) => (
          <div key={ev.en} className="flex items-center justify-between gap-3 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/50 px-4 py-3">
            <div>
              <div className="text-sm font-bold text-emerald-950 dark:text-emerald-50">{lang === "bn" ? ev.bn : ev.en}</div>
              <div className="text-xs text-slate-500 dark:text-emerald-100/65">
                {ev.date.toLocaleDateString(lang === "bn" ? "bn-BD" : "en-US", { day: "numeric", month: "long", year: "numeric" })}
              </div>
            </div>
            <span className="shrink-0 px-3 py-1.5 rounded-full bg-emerald-700 text-white text-xs font-bold">
              {ev.days === 0
                ? lang === "bn" ? "আজ" : "Today"
                : lang === "bn" ? `${ev.days} দিন বাকি` : `${ev.days} days left`}
            </span>
          </div>
        ))}
      </div>
      <p className="text-[11px] text-slate-400 dark:text-emerald-100/50">
        {lang === "bn" ? "চাঁদ দেখার ওপর নির্ভর করে তারিখ ১ দিন এদিক-সেদিক হতে পারে।" : "Dates may shift by a day depending on moon sighting."}
      </p>
    </div>
  );
}
