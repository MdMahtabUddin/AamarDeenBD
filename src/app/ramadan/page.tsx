"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { MoonStar, BookOpen, Calculator, Sparkles, Clock } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import {
  calculatePrayerTimes,
  formatCountdown,
  formatTime,
} from "@/lib/services/prayer";
import { DuaCard } from "@/components/dua/DuaCard";
import { VERIFIED_DUAS } from "@/lib/services/dua";
import { ProgressCard } from "@/components/amal/ProgressCard";
import { RamadanCountdown } from "@/components/home/RamadanCountdown";

export default function RamadanPage() {
  const { lang, location, prayerSettings } = useApp();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const times = calculatePrayerTimes(location.lat, location.lng, now, prayerSettings);
  const sehriEnds = times.Fajr;
  const iftarTime = times.Maghrib;
  const remainingToIftar = Math.max(0, iftarTime.getTime() - now.getTime());

  const ramadanDua = VERIFIED_DUAS.find((d) => d.slug === "ramadan") || VERIFIED_DUAS[0];

  return (
    <div className="space-y-8 animate-fade-up">
      {/* Ramadan Hero */}
      <div className="rounded-3xl bg-gradient-to-br from-[#0f2e24] via-[#0a231b] to-[#1a1625] text-white p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 text-amber-300 text-xs font-semibold">
              <MoonStar className="w-4 h-4" />
              <span>{lang === "bn" ? "রমজান সঙ্গী" : "Ramadan Companion"}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold">
              🌙 {lang === "bn" ? "রমজান মুবারক" : "Ramadan Mubarak"}
            </h1>
            <p className="text-sm text-emerald-100/80">
              {lang === "bn" ? location.nameBn : location.name}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl bg-white/10 border border-white/10">
              <div className="text-xs text-emerald-100/70 mb-1">
                {lang === "bn" ? "সেহরি শেষ" : "Sehri Ends"}
              </div>
              <div className="font-bold text-base sm:text-lg text-amber-300">
                {formatTime(sehriEnds, lang)}
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 border border-white/10">
              <div className="text-xs text-emerald-100/70 mb-1">
                {lang === "bn" ? "ইফতারের সময়" : "Iftar Time"}
              </div>
              <div className="font-bold text-base sm:text-lg text-amber-300">
                {formatTime(iftarTime, lang)}
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-amber-500/20 border border-amber-400/30">
              <div className="text-xs text-amber-200 mb-1 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>{lang === "bn" ? "ইফতার বাকি" : "Until Iftar"}</span>
              </div>
              <div className="font-mono font-bold text-base sm:text-lg text-white" suppressHydrationWarning>
                {formatCountdown(remainingToIftar)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full Ramadan Countdown + Sehri/Iftar */}
      <RamadanCountdown />

      {/* Ramadan Quran Plan, Taraweeh, Fidya, Laylatul Qadr */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-5 space-y-2">
          <BookOpen className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
          <h3 className="font-bold text-base">
            {lang === "bn" ? "রমজান কুরআন খতম পরিকল্পনা" : "Ramadan Quran Plan"}
          </h3>
          <p className="text-xs text-slate-600 dark:text-emerald-100/70 leading-relaxed">
            {lang === "bn"
              ? "প্রতিদিন ১ পারা (প্রতি ওয়াক্ত নামাজের পর ৪ পৃষ্ঠা) তিলাওয়াত করলে ৩০ দিনে সম্পূর্ণ কুরআন খতম করা সহজ হয়।"
              : "Reading 4 pages after each of the 5 daily prayers completes 1 Juz per day (30 Juz in 30 days)."}
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-5 space-y-2">
          <MoonStar className="w-5 h-5 text-amber-600" />
          <h3 className="font-bold text-base">
            {lang === "bn" ? "তারাবীহ নামাজ" : "Taraweeh Information"}
          </h3>
          <p className="text-xs text-slate-600 dark:text-emerald-100/70 leading-relaxed">
            {lang === "bn"
              ? "ইশার নামাজের পর ২ রাকাত করে তারাবীহ আদায় করা সুন্নাতে মুয়াক্কাদাহ। বাংলাদেশে প্রচলিত ২০ রাকাত এবং ৮ রাকাত—উভয় আমলেরই ফিকহী দলিল রয়েছে।"
              : "Prayed after Isha in sets of two rak'ahs. Both 20 rak'ahs and 8 rak'ahs have recognized scholarly precedents across schools."}
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-5 space-y-2">
          <Sparkles className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
          <h3 className="font-bold text-base">
            {lang === "bn" ? "লাইলাতুল কদর ও শেষ ১০ রাত" : "Laylatul Qadr & Last 10 Nights"}
          </h3>
          <p className="text-xs text-slate-600 dark:text-emerald-100/70 leading-relaxed">
            {lang === "bn"
              ? "শেষ দশ রাতের বেজোড় রাতগুলোতে (২১, ২৩, ২৫, ২৭, ২৯) ইতিকাফ, কিয়ামুল লাইল ও 'আল্লাহুম্মা ইন্নাকা আফুউউন...' দোয়া বেশি বেশি পাঠ করুন।"
              : "Seek Laylatul Qadr in the odd nights of the last 10 nights through Qiyam, Quran, and seeking Allah's pardon."}
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-5 space-y-2">
          <Calculator className="w-5 h-5 text-amber-600" />
          <h3 className="font-bold text-base">
            {lang === "bn" ? "ফিদইয়া ও যাকাত" : "Fidya & Zakat"}
          </h3>
          <p className="text-xs text-slate-600 dark:text-emerald-100/70 leading-relaxed">
            {lang === "bn"
              ? "স্থায়ীভাবে অক্ষম বৃদ্ধ বা আরোগ্য অযোগ্য অসুস্থ ব্যক্তি রোজা রাখতে না পারলে প্রতিটি রোজার জন্য একজন মিসকিনকে খাদ্য (ফিদইয়া) প্রদান করবেন।"
              : "Those permanently unable to fast due to chronic illness or old age pay Fidya (feeding a needy person per missed day)."}
          </p>
          <Link
            href="/zakat-calculator"
            className="inline-block text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline pt-1"
          >
            {lang === "bn" ? "যাকাত হিসাব করুন →" : "Open Zakat Calculator →"}
          </Link>
        </div>
      </div>

      {/* Ramadan Dua & Daily Amal */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DuaCard dua={ramadanDua} />
        <ProgressCard compact />
      </div>
    </div>
  );
}
