"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Volume2,
  Pause,
  Share2,
  ArrowRight,
  MapPin,
  Calendar,
  Sparkles,
  ShieldCheck,
  Mic,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { PrayerCard } from "@/components/prayer/PrayerCard";
import { ProgressCard } from "@/components/amal/ProgressCard";
import { DhikrCounter } from "@/components/dhikr/DhikrCounter";
import { SearchBox } from "@/components/common/SearchBox";
import { ShareButtons } from "@/components/common/ShareButtons";
import { ShareImageButton } from "@/components/common/ShareImageButton";
import { RamadanCountdown } from "@/components/home/RamadanCountdown";
import { getDailyAyah } from "@/lib/services/quran";
import { getDailyDua } from "@/lib/services/dua";
import { VERIFIED_HADITHS } from "@/lib/services/hadith";
import { KNOWLEDGE_ARTICLES } from "@/lib/services/knowledge";
import { ASMA_UL_HUSNA } from "@/lib/services/names";
import { arabicToBanglaPronunciation } from "@/lib/utils/arabicToBangla";
import { getGregorianDateString, getHijriDateString } from "@/lib/services/prayer";

export default function HomePage() {
  const { lang, t } = useApp();
  const [playingDaily, setPlayingDaily] = useState(false);
  const [announcement, setAnnouncement] = useState<{
    title_bn: string;
    title_en: string;
    body_bn: string;
    body_en: string;
  } | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    fetch("/api/announcements")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.announcements) && d.announcements.length > 0) {
          setAnnouncement(d.announcements[0]);
        }
      })
      .catch(() => {});
  }, []);

  const now = new Date();
  const isFriday = now.getDay() === 5;
  const hijriDate = getHijriDateString(now, lang);
  const gregorianDate = getGregorianDateString(now, lang);
  const dailyAyah = getDailyAyah(now);
  const dailyAyahPron =
    dailyAyah.banglaPronunciation || arabicToBanglaPronunciation(dailyAyah.arabic);
  const dailyDua = getDailyDua(now);
  const dailyHadith =
    VERIFIED_HADITHS[Math.floor(now.getTime() / 86400000) % VERIFIED_HADITHS.length];
  const dailyName =
    ASMA_UL_HUSNA[Math.floor(now.getTime() / 86400000) % ASMA_UL_HUSNA.length];

  const quickActions = [
    { href: "/prayer-times", icon: "🕌", label: t.nav.prayer },
    { href: "/quran", icon: "📖", label: t.nav.quran },
    { href: "/dua", icon: "🤲", label: t.nav.dua },
    { href: "/dhikr", icon: "📿", label: t.nav.dhikr },
    { href: "/qibla", icon: "🕋", label: t.nav.qibla },
    { href: "/zakat-calculator", icon: "💰", label: t.nav.zakat },
  ];

  const toggleDailyAudio = () => {
    if (playingDaily) {
      audioRef.current?.pause();
      setPlayingDaily(false);
      return;
    }
    const audio = new Audio(dailyAyah.audioUrl);
    audioRef.current = audio;
    audio.onended = () => setPlayingDaily(false);
    audio.play().catch(() => setPlayingDaily(false));
    setPlayingDaily(true);
  };

  const shareDailyAyah = async () => {
    const text = `${dailyAyah.arabic}\n\n${lang === "bn" ? dailyAyah.bangla : dailyAyah.english}\n— ${lang === "bn" ? dailyAyah.surahNameBn : dailyAyah.surahNameEn} (${dailyAyah.surahNumber}:${dailyAyah.ayahNumber})`;
    if (navigator.share) {
      await navigator.share({ title: "AmarDeen Daily Ayah", text }).catch(() => {});
    } else {
      await navigator.clipboard.writeText(text);
    }
  };

  return (
    <div className="space-y-8 animate-fade-up">
      {/* Subtle Live Announcement Bar */}
      {announcement && (
        <div className="rounded-2xl bg-emerald-50/90 dark:bg-emerald-950/50 border border-emerald-900/10 dark:border-emerald-400/15 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full bg-emerald-700 text-white font-semibold text-[10px]">
              {lang === "bn" ? "ঘোষণা" : "Notice"}
            </span>
            <span className="font-semibold text-emerald-950 dark:text-emerald-100">
              {lang === "bn" ? announcement.title_bn : announcement.title_en}:
            </span>
            <span className="text-slate-600 dark:text-emerald-100/75">
              {lang === "bn" ? announcement.body_bn : announcement.body_en}
            </span>
          </div>
        </div>
      )}

      {/* Hero Section: welcome (left) + small Ramadan countdown (right) */}
      <section className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 text-xs font-semibold shadow-2xs" suppressHydrationWarning>
            <span>🌙 {hijriDate}</span>
            <span className="opacity-40">•</span>
            <span>{gregorianDate}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-emerald-950 dark:text-emerald-50">
            {lang === "bn" ? "আমার দ্বীন প্ল্যাটফর্মে স্বাগতম" : "Welcome to AmarDeen"}
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-emerald-100/75">
            {lang === "bn"
              ? "সঠিক নামাজের সময়, কুরআন ও সহীহ দোয়া-হাদিস নিয়ে আপনার প্রতিদিনের দ্বীনি সঙ্গী।"
              : "Your daily Islamic companion with accurate prayer times, Quran, and authentic dua & hadith."}
          </p>
          <div className="w-full max-w-md pt-1">
            <SearchBox />
          </div>
        </div>

        <RamadanCountdown variant="compact" />
      </section>

      {/* Next Prayer Card */}
      <section>
        <PrayerCard compact />
      </section>

      {/* Jumu'ah Sunnah Reminder on Fridays */}
      {isFriday && (
        <section className="rounded-2xl bg-gradient-to-r from-amber-500/15 via-emerald-500/10 to-emerald-700/15 border border-amber-500/25 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
              🕌 {lang === "bn" ? "জুমুআ মুবারক — শুক্রবারের সুন্নাহ" : "Jumu'ah Mubarak — Friday Sunnah"}
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-emerald-100/85">
              {lang === "bn"
                ? "গোসল করা, উত্তম পোশাক পরা, সূরা আল-কাহফ তিলাওয়াত ও বেশি বেশি দরূদ শরীফ পাঠ করুন।"
                : "Take Ghusl, wear clean attire, recite Surah Al-Kahf, and send abundant Durood upon the Prophet (ﷺ)."}
            </p>
          </div>
          <Link
            href="/quran/surah/al-kahf"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold shrink-0"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{lang === "bn" ? "সূরা আল-কাহফ পড়ুন" : "Read Surah Al-Kahf"}</span>
          </Link>
        </section>
      )}

      {/* Quick Actions */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-bold text-lg text-emerald-950 dark:text-emerald-50">
            {t.home.quickActions}
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/names-of-allah"
              className="text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-900/10 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 transition-colors"
            >
              ✨ {t.nav.namesOfAllah}
            </Link>
            <Link
              href="/ramadan"
              className="text-xs font-semibold px-3 py-1.5 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300 hover:bg-amber-500/25 transition-colors"
            >
              🌙 {t.nav.ramadan}
            </Link>
            <Link
              href="/ask-ai"
              className="text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-700/10 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-700/20 transition-colors inline-flex items-center gap-1"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {t.nav.askAi}
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {quickActions.map((qa) => (
            <Link
              key={qa.href}
              href={qa.href}
              className="group rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-4 flex flex-col items-center justify-center gap-2 text-center shadow-xs hover:shadow-md hover:border-emerald-600/30 hover:-translate-y-0.5 transition-all"
            >
              <span className="text-2xl sm:text-3xl group-hover:scale-110 transition-transform">
                {qa.icon}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-emerald-950 dark:text-emerald-100">
                {qa.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Daily Quran & Daily Dua */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Quran Ayah */}
        <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-6 shadow-xs flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                📖 {t.home.todaysQuran}
              </span>
              <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-medium">
                {lang === "bn" ? dailyAyah.surahNameBn : dailyAyah.surahNameEn} •{" "}
                {dailyAyah.surahNumber}:{dailyAyah.ayahNumber}
              </span>
            </div>

            <p className="font-arabic text-2xl sm:text-3xl leading-loose text-right text-emerald-950 dark:text-emerald-50">
              {dailyAyah.arabic}
            </p>

            {dailyAyahPron && (
              <div className="px-3.5 py-2 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/35 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200">
                <span className="font-semibold mr-1.5">
                  {lang === "bn" ? "উচ্চারণ:" : "Pronunciation:"}
                </span>
                {dailyAyahPron}
              </div>
            )}

            <div className="space-y-1.5 text-sm">
              <p className="font-medium text-slate-800 dark:text-emerald-50/90 leading-relaxed">
                {dailyAyah.bangla}
              </p>
              <p className="text-slate-500 dark:text-emerald-100/65 leading-relaxed">
                {dailyAyah.english}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-emerald-900/10 dark:border-emerald-400/10">
            <Link
              href={`/quran/surah/${dailyAyah.surahSlug}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{t.home.readFullSurah}</span>
            </Link>
            <Link
              href={`/quran/surah/${dailyAyah.surahSlug}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-800 dark:text-amber-300 text-xs font-semibold transition-colors"
            >
              <Mic className="w-3.5 h-3.5" />
              <span>{lang === "bn" ? "ভয়েস যাচাই" : "Practice Voice"}</span>
            </Link>
            <button
              type="button"
              onClick={toggleDailyAudio}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-emerald-900/15 dark:border-emerald-400/20 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 text-xs font-medium"
            >
              {playingDaily ? <Pause className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span>{t.home.listen}</span>
            </button>
            <button
              type="button"
              onClick={shareDailyAyah}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-emerald-900/15 dark:border-emerald-400/20 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 text-xs font-medium"
            >
              <Share2 className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ShareButtons
              title="AmarDeen Daily Ayah"
              text={`${dailyAyah.arabic}\n\n${lang === "bn" ? dailyAyah.bangla : dailyAyah.english}\n— ${lang === "bn" ? dailyAyah.surahNameBn : dailyAyah.surahNameEn} (${dailyAyah.surahNumber}:${dailyAyah.ayahNumber})`}
            />
            <ShareImageButton
              heading={lang === "bn" ? "আজকের আয়াত" : "Ayah of the Day"}
              arabic={dailyAyah.arabic}
              translation={lang === "bn" ? dailyAyah.bangla : dailyAyah.english}
              reference={`${lang === "bn" ? dailyAyah.surahNameBn : dailyAyah.surahNameEn} (${dailyAyah.surahNumber}:${dailyAyah.ayahNumber})`}
            />
          </div>
        </div>

        {/* Today's Dua */}
        <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-6 shadow-xs flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                🤲 {t.home.todaysDua}
              </span>
              <span className="text-xs px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-800 dark:text-amber-300 font-medium">
                {lang === "bn" ? dailyDua.categoryBn : dailyDua.category}
              </span>
            </div>

            <h3 className="font-bold text-base sm:text-lg text-emerald-950 dark:text-emerald-50">
              {lang === "bn" ? dailyDua.titleBn : dailyDua.titleEn}
            </h3>

            <p className="font-arabic text-2xl leading-loose text-right text-emerald-950 dark:text-emerald-50 bg-emerald-50/40 dark:bg-emerald-950/30 p-3.5 rounded-2xl">
              {dailyDua.arabic}
            </p>

            <p className="text-xs sm:text-sm text-emerald-800 dark:text-emerald-300 font-medium">
              {dailyDua.transliterationBn}
            </p>

            <p className="text-sm text-slate-700 dark:text-emerald-100/85 leading-relaxed">
              {lang === "bn" ? dailyDua.meaningBn : dailyDua.meaningEn}
            </p>
          </div>

          <ShareButtons
            title="AmarDeen Daily Dua"
            text={`${dailyDua.arabic}\n\n${lang === "bn" ? dailyDua.meaningBn : dailyDua.meaningEn}\n— ${dailyDua.reference}`}
          />
          <div className="flex items-center justify-between pt-3 border-t border-emerald-900/10 dark:border-emerald-400/10 text-xs">
            <span className="text-slate-500 dark:text-emerald-100/60">{dailyDua.reference}</span>
            <Link
              href="/dua"
              className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              <span>{t.common.seeAll}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Daily Hadith & Asma ul-Husna Highlight */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-6 shadow-xs flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              📜 {lang === "bn" ? "আজকের সহীহ হাদিস" : "Today's Verified Hadith"}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-800 dark:text-amber-300 text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              {dailyHadith.grade}
            </span>
          </div>
          <p className="font-arabic text-xl sm:text-2xl leading-loose text-right text-emerald-950 dark:text-emerald-50">
            {dailyHadith.arabic}
          </p>
          <p className="text-sm sm:text-base font-medium text-slate-800 dark:text-emerald-50/90 leading-relaxed">
            {lang === "bn" ? dailyHadith.bangla : dailyHadith.english}
          </p>
          <ShareButtons
            title="AmarDeen Daily Hadith"
            text={`${dailyHadith.arabic}\n\n${lang === "bn" ? dailyHadith.bangla : dailyHadith.english}\n— ${lang === "bn" ? dailyHadith.collectionBn : dailyHadith.collection} #${dailyHadith.hadithNumber}`}
          />
          <div className="flex items-center justify-between pt-2 border-t border-emerald-900/10 text-xs text-slate-500">
            <span>
              {lang === "bn" ? dailyHadith.collectionBn : dailyHadith.collection} • #
              {dailyHadith.hadithNumber}
            </span>
            <Link
              href="/hadith"
              className="font-semibold text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
            >
              <span>{t.common.seeAll}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Asma ul-Husna Card */}
        <Link
          href="/names-of-allah"
          className="rounded-3xl bg-gradient-to-br from-emerald-800 to-[#062e23] text-white p-6 shadow-md hover:shadow-xl transition-all flex flex-col justify-between space-y-4 group"
        >
          <div className="flex items-center justify-between text-xs text-amber-300 font-semibold">
            <span>✨ {lang === "bn" ? "আসমাউল হুসনা" : "Asma ul-Husna"}</span>
            <span>#{dailyName.number} / 99</span>
          </div>
          <div className="text-center py-2 space-y-1.5">
            <div className="font-arabic text-4xl text-amber-200 group-hover:scale-105 transition-transform">
              {dailyName.arabic}
            </div>
            <div className="font-bold text-lg">
              {lang === "bn" ? dailyName.banglaPron : dailyName.transliteration}
            </div>
            <div className="text-xs text-emerald-100/80">
              {lang === "bn" ? dailyName.meaningBn : dailyName.meaningEn}
            </div>
          </div>
          <div className="flex items-center justify-between text-xs text-amber-200 pt-2 border-t border-white/15">
            <span>{lang === "bn" ? "৯৯টি নাম দেখুন" : "Explore all 99 Names"}</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </Link>
      </section>

      {/* Daily Amal & Dhikr Counter */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ProgressCard compact />
        <DhikrCounter compact />
      </section>

      {/* Islamic Articles */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-lg text-emerald-950 dark:text-emerald-50">
            📚 {t.home.articles}
          </h2>
          <Link
            href="/islamic-questions"
            className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
          >
            <span>{t.common.seeAll}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {KNOWLEDGE_ARTICLES.slice(0, 3).map((art) => (
            <Link
              key={art.id}
              href={`/islamic-questions/${art.slug}`}
              className="rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-5 shadow-xs hover:shadow-md hover:border-emerald-600/30 transition-all space-y-2"
            >
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                {art.category}
              </span>
              <h3 className="font-bold text-base text-emerald-950 dark:text-emerald-50">
                {lang === "bn" ? art.questionBn : art.questionEn}
              </h3>
              <p className="text-xs text-slate-600 dark:text-emerald-100/70 line-clamp-2">
                {lang === "bn" ? art.shortAnswerBn : art.shortAnswerEn}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Nearby Mosques & Islamic Calendar Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link
          href="/mosques"
          className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-6 shadow-xs hover:shadow-md hover:border-emerald-600/30 transition-all flex items-center justify-between gap-4"
        >
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <MapPin className="w-4 h-4" />
              <span>{t.home.nearbyMosques}</span>
            </div>
            <h3 className="font-bold text-lg">
              {lang === "bn" ? "মসজিদ ম্যাপ ও মহিলাদের জুমুআ" : "Mosque Map & Women's Jummah"}
            </h3>
            <p className="text-xs text-slate-500 dark:text-emerald-100/65">
              {lang === "bn"
                ? "লাইভ ম্যাপ, নিকটতম মসজিদ ও যেসব মসজিদে মহিলাদের নামাজ-জুমুআর ব্যবস্থা আছে তা দেখুন"
                : "Interactive map, nearby mosques & directory of mosques with women's prayer/Jummah spaces"}
            </p>
          </div>
          <ArrowRight className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0" />
        </Link>

        <Link
          href="/islamic-calendar"
          className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-6 shadow-xs hover:shadow-md hover:border-emerald-600/30 transition-all flex items-center justify-between gap-4"
        >
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
              <Calendar className="w-4 h-4" />
              <span>{t.home.islamicCalendar}</span>
            </div>
            <h3 className="font-bold text-lg">
              {lang === "bn" ? "হিজরি ও গ্রেগরিয়ান ক্যালেন্ডার" : "Hijri & Gregorian Calendar"}
            </h3>
            <p className="text-xs text-slate-500 dark:text-emerald-100/65">
              {lang === "bn"
                ? "রমজান, ঈদ, আশুরা, আরাফাহ ও গুরুত্বপূর্ণ ইসলামিক তারিখ"
                : "Ramadan, Eid, Ashura, Arafah & monthly Hijri navigation"}
            </p>
          </div>
          <ArrowRight className="w-5 h-5 text-amber-600 shrink-0" />
        </Link>
      </section>
    </div>
  );
}
