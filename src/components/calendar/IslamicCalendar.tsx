"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Calendar as CalIcon } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { getHijriDateString } from "@/lib/services/prayer";

const IMPORTANT_DATES = [
  { hijri: "1 Ramadan", bn: "পবিত্র রমজান শুরু", en: "Start of Ramadan", noteBn: "চাঁদ দেখার ওপর নির্ভরশীল", noteEn: "Subject to moon sighting" },
  { hijri: "27 Ramadan (Odd Nights)", bn: "লাইলাতুল কদর (সম্ভাব্য শেষ দশ রাত)", en: "Laylatul Qadr (Last 10 Odd Nights)", noteBn: "২১, ২৩, ২৫, ২৭, ২৯ রমজানে অনুসন্ধানযোগ্য", noteEn: "Sought in the odd nights of the last 10 nights" },
  { hijri: "1 Shawwal", bn: "ঈদুল ফিতর", en: "Eid al-Fitr", noteBn: "", noteEn: "" },
  { hijri: "9 Dhul-Hijjah", bn: "আরাফার দিন", en: "Day of Arafah", noteBn: "হাজিদের ছাড়া অন্যদের জন্য রোজা রাখা অত্যন্ত ফজিলতপূর্ণ", noteEn: "Fasting recommended for non-pilgrims" },
  { hijri: "10 Dhul-Hijjah", bn: "ঈদুল আযহা", en: "Eid al-Adha", noteBn: "", noteEn: "" },
  { hijri: "10 Muharram", bn: "আশুরা", en: "Day of Ashura", noteBn: "৯ ও ১০ অথবা ১০ ও ১১ মহররম রোজা রাখা সুন্নত", noteEn: "Fasting on 9th & 10th Muharram" },
  { hijri: "12 Rabi' al-Awwal", bn: "১২ রবিউল আউয়াল (সীরাত আলোচনা)", en: "12 Rabi' al-Awwal", noteBn: "ঈদে মিলাদুন্নবী উদযাপনের বিষয়ে আলেমদের মধ্যে মতপার্থক্য রয়েছে।", noteEn: "Note: Scholars hold differing views on observing Mawlid." },
];

export function IslamicCalendar() {
  const { lang } = useApp();
  const [monthOffset, setMonthOffset] = useState(0);

  const base = new Date();
  const viewDate = new Date(base.getFullYear(), base.getMonth() + monthOffset, 1);
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startDay = viewDate.getDay();

  const monthTitle = viewDate.toLocaleDateString(lang === "bn" ? "bn-BD" : "en-US", {
    month: "long",
    year: "numeric",
  });

  const hijriMonthBanner = getHijriDateString(new Date(year, month, 15), lang);
  const todayStr = new Date().toDateString();

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-5 sm:p-6 shadow-xs">
        <div className="flex items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="font-bold text-xl text-emerald-950 dark:text-emerald-50">
              {monthTitle}
            </h2>
            <p className="text-xs sm:text-sm text-emerald-700 dark:text-emerald-400 font-medium">
              {hijriMonthBanner}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMonthOffset((m) => m - 1)}
              className="p-2 rounded-xl border border-emerald-900/15 hover:bg-emerald-50 dark:hover:bg-emerald-950"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setMonthOffset(0)}
              className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-xs font-semibold text-emerald-800 dark:text-emerald-300"
            >
              {lang === "bn" ? "আজ" : "Today"}
            </button>
            <button
              type="button"
              onClick={() => setMonthOffset((m) => m + 1)}
              className="p-2 rounded-xl border border-emerald-900/15 hover:bg-emerald-50 dark:hover:bg-emerald-950"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-semibold text-slate-500 mb-2">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} className="py-1">
              {d}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1.5">
          {Array.from({ length: startDay }).map((_, idx) => (
            <div key={`empty-${idx}`} className="h-16 sm:h-20 rounded-xl bg-transparent" />
          ))}
          {Array.from({ length: daysInMonth }).map((_, idx) => {
            const day = idx + 1;
            const d = new Date(year, month, day);
            const isToday = d.toDateString() === todayStr;
            const hijriDay = new Intl.DateTimeFormat("en-US-u-ca-islamic-umalqura", {
              day: "numeric",
            }).format(d);

            return (
              <div
                key={day}
                className={`h-16 sm:h-20 rounded-xl border p-1.5 sm:p-2 flex flex-col justify-between transition-colors ${
                  isToday
                    ? "bg-emerald-700 text-white border-emerald-700 shadow-sm"
                    : "border-emerald-900/10 dark:border-emerald-400/10 bg-emerald-50/20 dark:bg-emerald-950/20"
                }`}
              >
                <span className="text-xs sm:text-sm font-bold">{day}</span>
                <span
                  className={`text-[10px] sm:text-xs self-end ${
                    isToday ? "text-amber-200 font-semibold" : "text-emerald-700 dark:text-emerald-400"
                  }`}
                >
                  {hijriDay}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Important Islamic Dates */}
      <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-5 sm:p-6 shadow-xs space-y-4">
        <h3 className="font-bold text-lg flex items-center gap-2">
          <CalIcon className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
          <span>{lang === "bn" ? "গুরুত্বপূর্ণ ইসলামিক দিনসমূহ" : "Important Islamic Dates"}</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {IMPORTANT_DATES.map((item) => (
            <div
              key={item.hijri}
              className="p-4 rounded-2xl border border-emerald-900/10 dark:border-emerald-400/10 bg-emerald-50/30 dark:bg-emerald-950/20 space-y-1"
            >
              <div className="text-xs font-semibold text-amber-700 dark:text-amber-300">
                {item.hijri}
              </div>
              <div className="font-bold text-sm">{lang === "bn" ? item.bn : item.en}</div>
              {(item.noteBn || item.noteEn) && (
                <p className="text-xs text-slate-500 dark:text-emerald-100/65">
                  {lang === "bn" ? item.noteBn : item.noteEn}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
