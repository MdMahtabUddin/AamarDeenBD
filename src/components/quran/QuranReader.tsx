"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Bookmark,
  Copy,
  Check,
  Share2,
  Volume2,
  Pause,
  BookOpen,
  SlidersHorizontal,
  Flag,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { AyahItem, SurahMeta } from "@/lib/types";

export function QuranReader({
  surah,
  ayahs,
}: {
  surah: SurahMeta;
  ayahs: AyahItem[];
}) {
  const { lang, t, toggleBookmark, isBookmarked, openReportModal } = useApp();
  const [arabicSize, setArabicSize] = useState(28);
  const [translationSize, setTranslationSize] = useState(16);
  const [lineSpacing, setLineSpacing] = useState(1.8);
  const [showSettings, setShowSettings] = useState(false);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [playingAyah, setPlayingAyah] = useState<number | null>(null);
  const [openTafsir, setOpenTafsir] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    localStorage.setItem(
      "amardeen_last_read",
      JSON.stringify({
        surahNumber: surah.number,
        slug: surah.slug,
        nameBn: surah.nameBangla,
        nameEn: surah.nameEnglish,
        updatedAt: new Date().toISOString(),
      })
    );
  }, [surah]);

  const handlePlay = (ayah: AyahItem) => {
    if (!ayah.audioUrl) return;
    if (playingAyah === ayah.numberInSurah) {
      audioRef.current?.pause();
      setPlayingAyah(null);
      return;
    }
    if (audioRef.current) {
      audioRef.current.pause();
    }
    const audio = new Audio(ayah.audioUrl);
    audioRef.current = audio;
    audio.onended = () => setPlayingAyah(null);
    audio.play().catch(() => setPlayingAyah(null));
    setPlayingAyah(ayah.numberInSurah);
  };

  const handleCopy = async (ayah: AyahItem) => {
    const text = `${ayah.arabic}\n\n${ayah.bangla}\n${ayah.english}\n— ${surah.nameEnglish} (${surah.number}:${ayah.numberInSurah})`;
    await navigator.clipboard.writeText(text);
    setCopiedId(ayah.numberInSurah);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleShare = async (ayah: AyahItem) => {
    const text = `${ayah.arabic}\n${lang === "bn" ? ayah.bangla : ayah.english} — ${surah.nameEnglish} ${surah.number}:${ayah.numberInSurah}`;
    if (navigator.share) {
      await navigator.share({ title: surah.nameEnglish, text }).catch(() => {});
    } else {
      await handleCopy(ayah);
    }
  };

  return (
    <div className="space-y-6">
      {/* Surah Header */}
      <div className="rounded-3xl bg-gradient-to-br from-emerald-800 to-emerald-950 text-white p-6 sm:p-8 shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-wider text-amber-300 font-semibold mb-1">
              {surah.revelationType} • {surah.ayahCount} {lang === "bn" ? "আয়াত" : "Ayahs"}
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold">
              {surah.number}. {lang === "bn" ? surah.nameBangla : surah.nameEnglish}
            </h1>
            <p className="text-sm text-emerald-100/80 mt-1">
              {lang === "bn" ? surah.meaningBn : surah.meaningEn}
            </p>
          </div>
          <div className="text-right">
            <div className="font-arabic text-4xl sm:text-5xl text-amber-200">
              {surah.nameArabic}
            </div>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setShowSettings((v) => !v)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-medium transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>{lang === "bn" ? "ফন্ট ও রিডিং সেটিংস" : "Reading Settings"}</span>
          </button>

          <button
            type="button"
            onClick={() => openReportModal(`Surah ${surah.nameEnglish} (${surah.number})`)}
            className="inline-flex items-center gap-1.5 text-xs text-amber-200 hover:underline"
          >
            <Flag className="w-3.5 h-3.5" />
            <span>{t.common.reportIncorrect}</span>
          </button>
        </div>

        {showSettings && (
          <div className="mt-4 p-4 rounded-2xl bg-black/20 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <label className="space-y-1.5">
              <span>{lang === "bn" ? `আরবি ফন্ট (${arabicSize}px)` : `Arabic Font (${arabicSize}px)`}</span>
              <input
                type="range"
                min={20}
                max={42}
                value={arabicSize}
                onChange={(e) => setArabicSize(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </label>
            <label className="space-y-1.5">
              <span>{lang === "bn" ? `অনুবাদ ফন্ট (${translationSize}px)` : `Translation (${translationSize}px)`}</span>
              <input
                type="range"
                min={13}
                max={22}
                value={translationSize}
                onChange={(e) => setTranslationSize(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </label>
            <label className="space-y-1.5">
              <span>{lang === "bn" ? `লাইন স্পেসিং (${lineSpacing})` : `Line Spacing (${lineSpacing})`}</span>
              <input
                type="range"
                min={1.4}
                max={2.4}
                step={0.1}
                value={lineSpacing}
                onChange={(e) => setLineSpacing(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </label>
          </div>
        )}
      </div>

      {/* Ayahs */}
      {ayahs.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 p-8 text-center text-sm text-slate-600 dark:text-emerald-100/70">
          {lang === "bn"
            ? "এই সূরার পূর্ণ আয়াত লোড করতে ইন্টারনেট সংযোগ প্রয়োজন। অফলাইনে সূরা আল-ফাতিহা, আল-আসর ও আল-ইখলাস উপলব্ধ রয়েছে।"
            : "Internet connection is required to fetch this Surah's full text. Surah Al-Fatihah, Al-Asr, and Al-Ikhlas are available offline."}
        </div>
      ) : (
        <div className="space-y-4">
          {ayahs.map((ayah) => {
            const bmKey = `${surah.number}:${ayah.numberInSurah}`;
            const saved = isBookmarked("quran", bmKey);
            const isPlaying = playingAyah === ayah.numberInSurah;
            return (
              <div
                key={ayah.numberInSurah}
                className="rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-5 sm:p-6 shadow-xs space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
                    {surah.number}:{ayah.numberInSurah}
                  </span>

                  <div className="flex items-center gap-1.5">
                    {ayah.audioUrl && (
                      <button
                        type="button"
                        onClick={() => handlePlay(ayah)}
                        className={`p-2 rounded-xl text-xs flex items-center gap-1 transition-colors ${
                          isPlaying
                            ? "bg-emerald-700 text-white"
                            : "hover:bg-emerald-50 dark:hover:bg-emerald-950/60 text-slate-600 dark:text-emerald-200"
                        }`}
                        title={lang === "bn" ? "তিলাওয়াত শুনুন" : "Play Audio"}
                      >
                        {isPlaying ? <Pause className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => toggleBookmark("quran", bmKey)}
                      className={`p-2 rounded-xl transition-colors ${
                        saved
                          ? "text-amber-600 bg-amber-500/10"
                          : "hover:bg-emerald-50 dark:hover:bg-emerald-950/60 text-slate-600 dark:text-emerald-200"
                      }`}
                      title={t.common.bookmark}
                    >
                      <Bookmark className="w-4 h-4" fill={saved ? "currentColor" : "none"} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy(ayah)}
                      className="p-2 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-950/60 text-slate-600 dark:text-emerald-200"
                      title={t.common.copy}
                    >
                      {copiedId === ayah.numberInSurah ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleShare(ayah)}
                      className="p-2 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-950/60 text-slate-600 dark:text-emerald-200"
                      title={t.common.share}
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenTafsir(
                          openTafsir === ayah.numberInSurah ? null : ayah.numberInSurah
                        )
                      }
                      className="px-2.5 py-1.5 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-950/60 text-xs font-medium text-emerald-700 dark:text-emerald-300 flex items-center gap-1"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{lang === "bn" ? "তাফসীর" : "Tafsir"}</span>
                    </button>
                  </div>
                </div>

                <p
                  className="font-arabic text-right text-emerald-950 dark:text-emerald-50"
                  style={{ fontSize: `${arabicSize}px`, lineHeight: lineSpacing }}
                >
                  {ayah.arabic}
                </p>

                <div className="space-y-2 pt-2 border-t border-emerald-900/5 dark:border-emerald-400/10">
                  <p
                    className="text-slate-800 dark:text-emerald-100/90 leading-relaxed"
                    style={{ fontSize: `${translationSize}px` }}
                  >
                    {ayah.bangla}
                  </p>
                  <p
                    className="text-slate-500 dark:text-emerald-100/65 leading-relaxed"
                    style={{ fontSize: `${Math.max(13, translationSize - 2)}px` }}
                  >
                    {ayah.english}
                  </p>
                </div>

                {openTafsir === ayah.numberInSurah && (
                  <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-900/10 text-xs sm:text-sm text-slate-700 dark:text-emerald-100/80">
                    <div className="font-semibold text-emerald-800 dark:text-emerald-300 mb-1">
                      {lang === "bn" ? "সংক্ষিপ্ত তাফসীর নোট" : "Tafsir Note"}
                    </div>
                    <p>
                      {lang === "bn"
                        ? ayah.tafsirBn ||
                          "এই আয়াতের বিস্তারিত তাফসীরের জন্য তাফসীরে ইবনে কাসীর বা মাআরেফুল কুরআন অধ্যয়ন করুন।"
                        : ayah.tafsirEn ||
                          "For detailed exegesis of this verse, consult classical Tafsir works such as Tafsir Ibn Kathir."}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
