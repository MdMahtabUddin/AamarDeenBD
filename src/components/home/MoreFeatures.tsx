"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Play, Pause, BookOpen, Headphones, Sunrise, Moon, BedDouble, Plane } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { SURAH_LIST } from "@/lib/services/quran";

const DUA_CHIPS = [
  { href: "/dua/morning", icon: Sunrise, bn: "সকালের দোয়া", en: "Morning Dua" },
  { href: "/dua/evening", icon: Moon, bn: "সন্ধ্যার দোয়া", en: "Evening Dua" },
  { href: "/dua/sleeping", icon: BedDouble, bn: "ঘুমের দোয়া", en: "Sleep Dua" },
  { href: "/dua/travel", icon: Plane, bn: "সফরের দোয়া", en: "Travel Dua" },
];

export function MoreFeatures() {
  const { lang } = useApp();
  const [surah, setSurah] = useState(36);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [lastRead, setLastRead] = useState<{ slug: string; nameBn: string; nameEn: string; surahNumber: number } | null>(null);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const raw = localStorage.getItem("amardeen_last_read");
        if (raw) setLastRead(JSON.parse(raw));
      } catch {}
    });
    return () => audioRef.current?.pause();
  }, []);

  const toggleAudio = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio(`https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/${surah}.mp3`);
      audioRef.current.onended = () => setPlaying(false);
    }
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play().catch(() => {});
      setPlaying(true);
    }
  };

  const changeSurah = (n: number) => {
    setSurah(n);
    setPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
  };

  const selected = SURAH_LIST.find((s) => s.number === surah);

  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Quran audio player */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 text-white p-5 sm:p-6 shadow-lg space-y-4">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-amber-400/20 blur-2xl" />
        <div className="relative flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/25 backdrop-blur">
            <Headphones className="h-5 w-5 text-amber-300" />
          </span>
          <div>
            <h3 className="font-bold text-lg">{lang === "bn" ? "কুরআন তিলাওয়াত শুনুন" : "Listen to Quran"}</h3>
            <p className="text-xs text-emerald-100/75">
              {lang === "bn" ? "মিশারি রাশিদ আল-আফাসি" : "Mishary Rashid Alafasy"}
            </p>
          </div>
        </div>
        <div className="relative flex items-center gap-3">
          <button
            type="button"
            onClick={toggleAudio}
            aria-label={playing ? "Pause" : "Play"}
            className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-amber-400 text-emerald-950 shadow-lg transition-all hover:scale-105 active:scale-95"
          >
            {playing ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 translate-x-0.5" />}
          </button>
          <select
            value={surah}
            onChange={(e) => changeSurah(Number(e.target.value))}
            className="w-full rounded-2xl bg-white/10 ring-1 ring-white/25 backdrop-blur px-4 py-3 text-sm font-semibold text-white focus:outline-none [&>option]:text-emerald-950"
          >
            {SURAH_LIST.map((s) => (
              <option key={s.number} value={s.number}>
                {s.number}. {lang === "bn" ? s.nameBangla : s.nameEnglish}
              </option>
            ))}
          </select>
        </div>
        {selected && (
          <p className="relative text-xs text-emerald-100/75">
            {playing
              ? lang === "bn" ? `চলছে: সূরা ${selected.nameBangla}` : `Playing: Surah ${selected.nameEnglish}`
              : lang === "bn" ? "সূরা বেছে প্লে চাপুন" : "Choose a surah and press play"}
          </p>
        )}
      </div>

      {/* Continue reading + dua chips */}
      <div className="space-y-4">
        {lastRead ? (
          <Link
            href={`/quran/surah/${lastRead.slug}`}
            className="flex items-center justify-between gap-4 rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 text-emerald-950 dark:text-emerald-50 p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md hover:border-emerald-600/30"
          >
            <div className="flex items-center gap-3">
              <BookOpen className="h-7 w-7" />
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  {lang === "bn" ? "পড়া চালিয়ে যান" : "Continue Reading"}
                </div>
                <div className="font-bold">
                  {lastRead.surahNumber}. {lang === "bn" ? lastRead.nameBn : lastRead.nameEn}
                </div>
              </div>
            </div>
            <span className="text-2xl">→</span>
          </Link>
        ) : (
          <Link
            href="/quran"
            className="flex items-center justify-between gap-4 rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 text-emerald-950 dark:text-emerald-50 p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md hover:border-emerald-600/30"
          >
            <div className="flex items-center gap-3">
              <BookOpen className="h-7 w-7" />
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  {lang === "bn" ? "কুরআন পড়ুন" : "Read Quran"}
                </div>
                <div className="font-bold">{lang === "bn" ? "১১৪ সূরা বাংলা অর্থসহ" : "114 Surahs with meaning"}</div>
              </div>
            </div>
            <span className="text-2xl">→</span>
          </Link>
        )}

        <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-5 shadow-xs space-y-3">
          <h3 className="font-bold text-emerald-950 dark:text-emerald-50">
            🤲 {lang === "bn" ? "এখনকার দোয়া" : "Dua for Now"}
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {DUA_CHIPS.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="flex items-center gap-2 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 px-3.5 py-3 text-sm font-semibold text-emerald-900 dark:text-emerald-200 transition-all hover:bg-emerald-100 dark:hover:bg-emerald-900/60 hover:-translate-y-0.5"
              >
                <c.icon className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                {lang === "bn" ? c.bn : c.en}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
