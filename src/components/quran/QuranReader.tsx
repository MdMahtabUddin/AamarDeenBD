"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import {
  Bookmark,
  Copy,
  Check,
  Share2,
  Volume2,
  Pause,
  Play,
  BookOpen,
  SlidersHorizontal,
  Flag,
  Mic,
  MicOff,
  SkipBack,
  SkipForward,
  Repeat,
  X,
  CheckCircle2,
  RotateCcw,
  ArrowLeft,
  ArrowRight,
  Pencil,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { AyahItem, SurahMeta } from "@/lib/types";
import { QURAN_RECITERS, SURAH_LIST } from "@/lib/services/quran";
import { arabicToBanglaPronunciation } from "@/lib/utils/arabicToBangla";
import { evaluateRecitation, RecitationResult } from "@/lib/utils/recitationCheck";

interface SpeechRecognitionAlternative {
  transcript: string;
}

interface SpeechRecognitionResultItem {
  isFinal: boolean;
  length: number;
  [index: number]: SpeechRecognitionAlternative;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultItem>;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  abort?: () => void;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
}

export function QuranReader({
  surah,
  ayahs,
}: {
  surah: SurahMeta;
  ayahs: AyahItem[];
}) {
  const { lang, t, toggleBookmark, isBookmarked, openReportModal } = useApp();
  const [arabicSize, setArabicSize] = useState(30);
  const [translationSize, setTranslationSize] = useState(16);
  const [lineSpacing, setLineSpacing] = useState(1.9);
  const [showSettings, setShowSettings] = useState(false);
  const [showPronunciation, setShowPronunciation] = useState(true);
  const [showTranslation, setShowTranslation] = useState(true);

  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [playingAyah, setPlayingAyah] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const [repeatAyah, setRepeatAyah] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [reciter, setReciter] = useState("ar.alafasy");
  const [openTafsir, setOpenTafsir] = useState<number | null>(null);

  // Voice recitation state
  const [listeningAyah, setListeningAyah] = useState<number | null>(null);
  const [liveTranscript, setLiveTranscript] = useState<string>("");
  const [voiceResults, setVoiceResults] = useState<Record<number, RecitationResult>>({});
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const voiceTranscriptRef = useRef<string>("");
  const voiceAlternativesRef = useRef<string[]>([]);
  const silenceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeVoiceAyahRef = useRef<AyahItem | null>(null);

  // Custom Bangla pronunciation editor state
  const [customProns, setCustomProns] = useState<Record<string, string>>(() => {
    if (typeof window === "undefined") return {};
    try {
      const raw = localStorage.getItem("amardeen_custom_pron");
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });
  const [editingPronAyah, setEditingPronAyah] = useState<number | null>(null);
  const [pronDraft, setPronDraft] = useState("");

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const ayahRefs = useRef<Record<number, HTMLDivElement | null>>({});

  const autoPlayRef = useRef(autoPlay);
  const repeatAyahRef = useRef(repeatAyah);
  const playbackRateRef = useRef(playbackRate);
  const reciterRef = useRef(reciter);
  const playAyahRef = useRef<(index: number) => void>(() => {});

  useEffect(() => {
    autoPlayRef.current = autoPlay;
  }, [autoPlay]);

  useEffect(() => {
    repeatAyahRef.current = repeatAyah;
  }, [repeatAyah]);

  useEffect(() => {
    playbackRateRef.current = playbackRate;
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  useEffect(() => {
    reciterRef.current = reciter;
  }, [reciter]);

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
    return () => {
      audioRef.current?.pause();
      recognitionRef.current?.abort?.();
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
    };
  }, [surah]);

  const scrollToAyah = (numInSurah: number) => {
    const el = ayahRefs.current[numInSurah];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const playAyahByIndex = useCallback(
    (index: number) => {
      if (index < 0 || index >= ayahs.length) {
        setPlayingAyah(null);
        setIsPaused(false);
        return;
      }
      const target = ayahs[index];
      const audioSrc = target.globalNumber
        ? `https://cdn.islamic.network/quran/audio/128/${reciterRef.current}/${target.globalNumber}.mp3`
        : target.audioUrl;

      if (!audioSrc) return;

      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.onended = null;
      }

      const audio = new Audio(audioSrc);
      audio.playbackRate = playbackRateRef.current;
      audioRef.current = audio;

      setPlayingAyah(target.numberInSurah);
      setIsPaused(false);
      scrollToAyah(target.numberInSurah);

      audio.onended = () => {
        if (repeatAyahRef.current) {
          playAyahRef.current(index);
        } else if (autoPlayRef.current && index + 1 < ayahs.length) {
          playAyahRef.current(index + 1);
        } else {
          setPlayingAyah(null);
          setIsPaused(false);
        }
      };

      audio.play().catch(() => {
        setPlayingAyah(null);
        setIsPaused(false);
      });
    },
    [ayahs]
  );

  useEffect(() => {
    playAyahRef.current = playAyahByIndex;
  }, [playAyahByIndex]);

  const handleReciterChange = (nextReciter: string) => {
    setReciter(nextReciter);
    reciterRef.current = nextReciter;
    if (playingAyah !== null && !isPaused) {
      const idx = ayahs.findIndex((a) => a.numberInSurah === playingAyah);
      if (idx !== -1) {
        playAyahByIndex(idx);
      }
    }
  };

  const handlePlayToggle = (ayah: AyahItem) => {
    const idx = ayahs.findIndex((a) => a.numberInSurah === ayah.numberInSurah);
    if (playingAyah === ayah.numberInSurah) {
      if (isPaused) {
        audioRef.current?.play().catch(() => {});
        setIsPaused(false);
      } else {
        audioRef.current?.pause();
        setIsPaused(true);
      }
      return;
    }
    playAyahByIndex(idx);
  };

  const stopAudio = () => {
    audioRef.current?.pause();
    setPlayingAyah(null);
    setIsPaused(false);
  };

  const finalizeVoiceCheck = useCallback(() => {
    if (silenceTimerRef.current) {
      clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }
    const targetAyah = activeVoiceAyahRef.current;
    const combined = voiceTranscriptRef.current.trim();
    if (targetAyah && combined) {
      const candidates = [combined, ...voiceAlternativesRef.current].filter(Boolean);
      let bestEvaluation: RecitationResult | null = null;
      for (const cand of candidates) {
        const evalRes = evaluateRecitation(cand, targetAyah.arabic);
        if (!bestEvaluation || evalRes.score > bestEvaluation.score) {
          bestEvaluation = evalRes;
        }
      }
      if (bestEvaluation) {
        setVoiceResults((prev) => ({
          ...prev,
          [targetAyah.numberInSurah]: bestEvaluation!,
        }));
      }
    } else if (targetAyah) {
      setVoiceError(
        lang === "bn"
          ? "কোনো কথা শোনা যায়নি। অনুগ্রহ করে মাইক্রোফোনের কাছে গিয়ে আবার আরবিতে পড়ুন।"
          : "No speech detected. Please speak clearly into your microphone and try again."
      );
    }
    activeVoiceAyahRef.current = null;
    setListeningAyah(null);
    setLiveTranscript("");
  }, [lang]);

  const startVoiceCheck = (ayah: AyahItem) => {
    setVoiceError(null);

    // If user clicks again on the active listening Ayah, stop & evaluate immediately
    if (listeningAyah === ayah.numberInSurah) {
      recognitionRef.current?.stop();
      return;
    }

    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
      setIsPaused(true);
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRec) {
      setVoiceError(
        lang === "bn"
          ? "আপনার ব্রাউজার ভয়েস রেকগনিশন সাপোর্ট করে না। অনুগ্রহ করে Google Chrome বা Microsoft Edge ব্যবহার করুন।"
          : "Voice recognition is not supported in this browser. Please use Google Chrome or Microsoft Edge."
      );
      return;
    }

    try {
      // Abort any previous session completely and clear old cached result for this Ayah
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
      if (recognitionRef.current) {
        recognitionRef.current.onresult = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.onend = null;
        recognitionRef.current.abort?.();
        recognitionRef.current.stop();
      }

      voiceTranscriptRef.current = "";
      voiceAlternativesRef.current = [];
      activeVoiceAyahRef.current = ayah;
      setLiveTranscript("");
      setVoiceResults((prev) => {
        const next = { ...prev };
        delete next[ayah.numberInSurah];
        return next;
      });

      const rec = new SpeechRec();
      rec.lang = "ar-SA";
      rec.interimResults = true;
      rec.maxAlternatives = 3;
      rec.continuous = true;
      recognitionRef.current = rec;
      setListeningAyah(ayah.numberInSurah);

      rec.onresult = (event) => {
        if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);

        let finalPart = "";
        let interimPart = "";
        const altPieces: string[] = [];

        for (let i = 0; i < event.results.length; i++) {
          const resItem = event.results[i];
          const primary = resItem[0]?.transcript || "";
          if (resItem.isFinal) {
            finalPart += (finalPart ? " " : "") + primary;
            for (let a = 1; a < resItem.length; a++) {
              const altText = resItem[a]?.transcript;
              if (altText) altPieces.push(altText);
            }
          } else {
            interimPart += (interimPart ? " " : "") + primary;
          }
        }

        const liveText = [finalPart, interimPart].filter(Boolean).join(" ").trim();
        voiceTranscriptRef.current = liveText;
        if (altPieces.length > 0 && finalPart) {
          voiceAlternativesRef.current = altPieces;
        }
        setLiveTranscript(liveText);

        // Auto-stop and verify 2.2s after user pauses speaking
        silenceTimerRef.current = setTimeout(() => {
          rec.stop();
        }, 2200);
      };

      rec.onerror = (err) => {
        if (err.error === "aborted") return;
        if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
        if (err.error === "not-allowed") {
          setVoiceError(
            lang === "bn"
              ? "মাইক্রোফোন অনুমতি দেওয়া হয়নি। ব্রাউজার সেটিংস থেকে মাইক্রোফোন অনুমতি দিন।"
              : "Microphone permission denied. Please allow microphone access."
          );
        } else if (err.error === "no-speech") {
          setVoiceError(
            lang === "bn"
              ? "কোনো শব্দ পাওয়া যায়নি। আবার 'ভয়েস যাচাই' চাপুন এবং স্পষ্টভাবে আরবি পড়ুন।"
              : "No speech detected. Tap 'Recite' and speak clearly."
          );
        } else {
          setVoiceError(
            lang === "bn"
              ? "ভয়েস শোনা যায়নি বা নেটওয়ার্ক সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।"
              : "Could not hear recitation clearly. Please try again."
          );
        }
        activeVoiceAyahRef.current = null;
        setListeningAyah(null);
        setLiveTranscript("");
      };

      rec.onend = () => {
        if (activeVoiceAyahRef.current) {
          finalizeVoiceCheck();
        }
      };

      rec.start();
    } catch {
      activeVoiceAyahRef.current = null;
      setListeningAyah(null);
      setLiveTranscript("");
      setVoiceError(
        lang === "bn"
          ? "ভয়েস যাচাই শুরু করা যায়নি।"
          : "Could not start voice verification."
      );
    }
  };

  const handleCopy = async (ayah: AyahItem) => {
    const key = `${surah.number}:${ayah.numberInSurah}`;
    const pron = customProns[key] || ayah.banglaPronunciation || arabicToBanglaPronunciation(ayah.arabic);
    const text = `${ayah.arabic}\nউচ্চারণ: ${pron}\n\n${ayah.bangla}\n${ayah.english}\n— ${surah.nameEnglish} (${surah.number}:${ayah.numberInSurah})`;
    await navigator.clipboard.writeText(text);
    setCopiedId(ayah.numberInSurah);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const saveCustomPronunciation = async (ayahNum: number, submitToAdmin: boolean) => {
    const key = `${surah.number}:${ayahNum}`;
    const trimmed = pronDraft.trim();
    if (!trimmed) return;
    const updated = { ...customProns, [key]: trimmed };
    setCustomProns(updated);
    localStorage.setItem("amardeen_custom_pron", JSON.stringify(updated));
    setEditingPronAyah(null);

    if (submitToAdmin) {
      try {
        await fetch("/api/report", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            context: `Bangla Pronunciation Suggestion (${surah.nameEnglish} ${key})`,
            details: trimmed,
          }),
        });
      } catch {}
    }
  };

  const handleShare = async (ayah: AyahItem) => {
    const text = `${ayah.arabic}\n${lang === "bn" ? ayah.bangla : ayah.english} — ${surah.nameEnglish} ${surah.number}:${ayah.numberInSurah}`;
    if (navigator.share) {
      await navigator.share({ title: surah.nameEnglish, text }).catch(() => {});
    } else {
      await handleCopy(ayah);
    }
  };

  const activeIdx =
    playingAyah !== null
      ? ayahs.findIndex((a) => a.numberInSurah === playingAyah)
      : -1;

  return (
    <div className="space-y-6 pb-20">
      {/* Surah Hero Header */}
      <div className="rounded-3xl bg-gradient-to-br from-emerald-800 via-emerald-900 to-[#062e23] text-white p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-52 h-52 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />
        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-wider text-amber-300 font-semibold mb-1">
              {surah.revelationType} • {surah.ayahCount} {lang === "bn" ? "আয়াত" : "Ayahs"}
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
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

        {/* Action Toolbar */}
        <div className="relative mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {ayahs.length > 0 && (
              <button
                type="button"
                onClick={() =>
                  playingAyah !== null ? handlePlayToggle(ayahs[Math.max(0, activeIdx)]) : playAyahByIndex(0)
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold text-xs sm:text-sm transition-colors shadow-sm"
              >
                {playingAyah !== null && !isPaused ? (
                  <>
                    <Pause className="w-4 h-4" />
                    <span>{lang === "bn" ? "বিরতি দিন" : "Pause Surah"}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>{lang === "bn" ? "সূরা অটো-প্লে শুনুন" : "Play Surah (Auto-Play)"}</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowPronunciation((v) => !v)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                showPronunciation ? "bg-white/20 text-white" : "bg-white/10 text-white/60"
              }`}
            >
              {lang === "bn" ? "বাংলা উচ্চারণ" : "Bangla Pronunciation"}
            </button>

            <button
              type="button"
              onClick={() => setShowSettings((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-medium transition-colors"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{lang === "bn" ? "সেটিংস" : "Settings"}</span>
            </button>
          </div>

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
          <div className="mt-4 p-4 rounded-2xl bg-black/25 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 text-xs">
            <label className="space-y-1.5">
              <span>{lang === "bn" ? `আরবি ফন্ট (${arabicSize}px)` : `Arabic Size (${arabicSize}px)`}</span>
              <input
                type="range"
                min={22}
                max={44}
                value={arabicSize}
                onChange={(e) => setArabicSize(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </label>
            <label className="space-y-1.5">
              <span>{lang === "bn" ? `অনুবাদ ফন্ট (${translationSize}px)` : `Text Size (${translationSize}px)`}</span>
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
            <label className="space-y-1.5">
              <span>{lang === "bn" ? "ক্বারী নির্বাচন" : "Reciter"}</span>
              <select
                value={reciter}
                onChange={(e) => handleReciterChange(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-lg bg-emerald-950 border border-white/20 text-white"
              >
                {QURAN_RECITERS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {lang === "bn" ? r.nameBn : r.nameEn}
                  </option>
                ))}
              </select>
            </label>
            <div className="space-y-1.5">
              <span>{lang === "bn" ? "অডিও স্পিড ও অনুবাদ" : "Speed & Display"}</span>
              <div className="flex items-center gap-1.5">
                {[0.75, 1, 1.25].map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => setPlaybackRate(spd)}
                    className={`px-2 py-1 rounded-md font-semibold ${
                      playbackRate === spd ? "bg-amber-400 text-emerald-950" : "bg-white/10"
                    }`}
                  >
                    {spd}x
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setShowTranslation((v) => !v)}
                  className={`ml-auto px-2 py-1 rounded-md ${
                    showTranslation ? "bg-emerald-600" : "bg-white/10"
                  }`}
                >
                  {lang === "bn" ? "অনুবাদ" : "Translation"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Pronunciation & Voice Practice Helper Note */}
      <div className="rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/35 border border-emerald-900/10 dark:border-emerald-400/15 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-900 dark:text-emerald-200">
        <span>
          🎙️{" "}
          {lang === "bn"
            ? "প্রতিটি আয়াতে 'উচ্চারণ যাচাই' বাটনে ক্লিক করে আরবিতে পড়ুন — আপনার উচ্চারণ ও মাখরাজ যাচাই করে Pass বা সংশোধনের পরামর্শ দেওয়া হবে।"
            : "Tap 'Check Pronunciation' on any Ayah to recite aloud — get word-by-word accuracy and Makhraj pronunciation tips."}
        </span>
        <span className="opacity-75">
          {lang === "bn"
            ? "সঠিক তাজবীদ শিখতে অডিও শুনুন"
            : "Listen to audio for authentic Tajweed"}
        </span>
      </div>

      {voiceError && (
        <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/25 text-xs sm:text-sm text-amber-900 dark:text-amber-200 flex items-center justify-between gap-2">
          <span>{voiceError}</span>
          <button type="button" onClick={() => setVoiceError(null)} className="p-1">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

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
            const isPlaying = playingAyah === ayah.numberInSurah && !isPaused;
            const isActiveAyah = playingAyah === ayah.numberInSurah;
            const isListening = listeningAyah === ayah.numberInSurah;
            const voiceRes = voiceResults[ayah.numberInSurah];
            const banglaPron =
              customProns[bmKey] ||
              ayah.banglaPronunciation ||
              arabicToBanglaPronunciation(ayah.arabic);

            return (
              <div
                key={ayah.numberInSurah}
                ref={(el) => {
                  ayahRefs.current[ayah.numberInSurah] = el;
                }}
                className={`rounded-3xl bg-white dark:bg-[#0d1c16] border p-5 sm:p-6 transition-all space-y-4 ${
                  isActiveAyah
                    ? "border-emerald-600 ring-2 ring-emerald-500/25 shadow-md"
                    : "border-emerald-900/10 dark:border-emerald-400/15 shadow-xs"
                }`}
              >
                {/* Top Action Row */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
                      {surah.number}:{ayah.numberInSurah}
                    </span>
                    {isActiveAyah && (
                      <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 animate-pulse">
                        {isPaused
                          ? lang === "bn"
                            ? "বিরতি"
                            : "Paused"
                          : lang === "bn"
                          ? "চলছে..."
                          : "Playing..."}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handlePlayToggle(ayah)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                        isPlaying
                          ? "bg-emerald-700 text-white"
                          : "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 hover:bg-emerald-100"
                      }`}
                      title={lang === "bn" ? "তিলাওয়াত শুনুন (Auto-play)" : "Play Ayah"}
                    >
                      {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                      <span>{isPlaying ? (lang === "bn" ? "থামান" : "Pause") : (lang === "bn" ? "শুনুন" : "Play")}</span>
                    </button>

                    {/* Voice Recitation Check Button */}
                    <button
                      type="button"
                      onClick={() => startVoiceCheck(ayah)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                        isListening
                          ? "bg-red-600 text-white animate-pulse"
                          : "bg-amber-500/15 hover:bg-amber-500/25 text-amber-800 dark:text-amber-300"
                      }`}
                      title={lang === "bn" ? "ভয়েস দিয়ে তিলাওয়াত যাচাই করুন" : "Verify Recitation with Voice"}
                    >
                      {isListening ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                      <span>
                        {isListening
                          ? lang === "bn"
                            ? "থামান ও যাচাই করুন"
                            : "Stop & Verify"
                          : lang === "bn"
                          ? "উচ্চারণ যাচাই"
                          : "Check Pronunciation"}
                      </span>
                    </button>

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

                {/* Arabic Text */}
                <p
                  className="font-arabic text-right text-emerald-950 dark:text-emerald-50"
                  style={{ fontSize: `${arabicSize}px`, lineHeight: lineSpacing }}
                >
                  {ayah.arabic}
                </p>

                {/* Bangla Pronunciation */}
                {showPronunciation && banglaPron && (
                  <div className="px-4 py-2.5 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/35 border border-emerald-900/5 text-sm text-emerald-900 dark:text-emerald-200 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mr-2">
                          {lang === "bn" ? "বাংলা উচ্চারণ:" : "Pronunciation:"}
                        </span>
                        <span className="font-medium leading-relaxed">{banglaPron}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingPronAyah(
                            editingPronAyah === ayah.numberInSurah ? null : ayah.numberInSurah
                          );
                          setPronDraft(banglaPron);
                        }}
                        className="p-1.5 rounded-lg hover:bg-emerald-100 dark:hover:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 shrink-0"
                        title={lang === "bn" ? "শুদ্ধ বাংলা উচ্চারণ লিখুন" : "Edit Bangla Pronunciation"}
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    {ayah.transliterationEn && (
                      <div className="text-xs text-slate-500 dark:text-emerald-100/55 italic">
                        {ayah.transliterationEn}
                      </div>
                    )}

                    {editingPronAyah === ayah.numberInSurah && (
                      <div className="pt-2 border-t border-emerald-900/10 space-y-2">
                        <input
                          type="text"
                          value={pronDraft}
                          onChange={(e) => setPronDraft(e.target.value)}
                          placeholder={
                            lang === "bn"
                              ? "সঠিক বাংলা উচ্চারণ লিখুন..."
                              : "Write refined Bangla pronunciation..."
                          }
                          className="w-full px-3 py-2 rounded-xl border border-emerald-900/15 bg-white dark:bg-[#0d1c16] text-sm"
                        />
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => saveCustomPronunciation(ayah.numberInSurah, false)}
                            className="px-3 py-1.5 rounded-lg bg-emerald-700 text-white text-xs font-semibold"
                          >
                            {lang === "bn" ? "সংরক্ষণ করুন" : "Save Locally"}
                          </button>
                          <button
                            type="button"
                            onClick={() => saveCustomPronunciation(ayah.numberInSurah, true)}
                            className="px-3 py-1.5 rounded-lg bg-amber-500 text-emerald-950 text-xs font-semibold"
                          >
                            {lang === "bn" ? "সংরক্ষণ ও অ্যাডমিনকে পাঠান" : "Save & Suggest to Admin"}
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingPronAyah(null)}
                            className="px-3 py-1.5 rounded-lg border border-emerald-900/15 text-xs"
                          >
                            {t.common.close}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Live Speech Recognition Transcript while Listening */}
                {isListening && (
                  <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/25 space-y-2 animate-fade-up">
                    <div className="flex items-center justify-between gap-2 text-xs font-bold text-red-700 dark:text-red-300">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
                        {lang === "bn"
                          ? "আপনার উচ্চারণ শুনছি... স্পষ্টভাবে আরবিতে পড়ুন (পড়া শেষে ২ সেকেন্ড থামুন বা বাটনে চাপুন)"
                          : "Listening to your pronunciation... Recite clearly in Arabic"}
                      </span>
                      <button
                        type="button"
                        onClick={() => recognitionRef.current?.stop()}
                        className="px-2.5 py-1 rounded-lg bg-red-600 text-white text-[11px]"
                      >
                        {lang === "bn" ? "উচ্চারণ যাচাই করুন" : "Verify Now"}
                      </button>
                    </div>
                    <div className="font-arabic text-xl text-right text-emerald-950 dark:text-emerald-100 min-h-[28px]" dir="rtl">
                      {liveTranscript || "..."}
                    </div>
                  </div>
                )}

                {/* Pronunciation Verification Feedback */}
                {!isListening && voiceRes && (
                  <div
                    className={`p-4 rounded-2xl border space-y-3 animate-fade-up ${
                      voiceRes.passed
                        ? "bg-emerald-500/10 border-emerald-500/30"
                        : "bg-amber-500/10 border-amber-500/30"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-bold text-sm">
                        {voiceRes.passed ? (
                          <>
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                            <span className="text-emerald-800 dark:text-emerald-300">
                              {lang === "bn"
                                ? `মাশাআল্লাহ! উচ্চারণ শুদ্ধ হয়েছে — Pass (${voiceRes.score}%)`
                                : `MashaAllah! Pronunciation Passed (${voiceRes.score}%)`}
                            </span>
                          </>
                        ) : (
                          <>
                            <RotateCcw className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                            <span className="text-amber-800 dark:text-amber-300">
                              {lang === "bn"
                                ? `উচ্চারণ পুরোপুরি শুদ্ধ হয়নি — আবার চেষ্টা করুন (${voiceRes.score}%)`
                                : `Pronunciation needs improvement — Try again (${voiceRes.score}%)`}
                            </span>
                          </>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5">
                        {!voiceRes.passed && (
                          <button
                            type="button"
                            onClick={() => handlePlayToggle(ayah)}
                            className="px-2.5 py-1 rounded-lg bg-emerald-700 text-white text-xs font-semibold"
                          >
                            {lang === "bn" ? "আগে শুনুন" : "Listen First"}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => startVoiceCheck(ayah)}
                          className="px-3 py-1 rounded-lg bg-amber-500 text-emerald-950 text-xs font-bold"
                        >
                          {lang === "bn" ? "আবার যাচাই করুন" : "Try Again"}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setVoiceResults((prev) => {
                              const next = { ...prev };
                              delete next[ayah.numberInSurah];
                              return next;
                            })
                          }
                          className="p-1 rounded-lg hover:bg-black/10 text-slate-500"
                          title="Clear"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Spoken vs Target Pronunciation Comparison */}
                    {voiceRes.spokenRaw && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs bg-white/70 dark:bg-black/25 p-3 rounded-xl">
                        <div>
                          <div className="font-bold text-slate-500 dark:text-emerald-100/60 mb-0.5">
                            {lang === "bn" ? "আপনার উচ্চারিত (শোনা গেছে):" : "Your Pronunciation:"}
                          </div>
                          <div className="font-arabic text-base text-right" dir="rtl">
                            {voiceRes.spokenRaw}
                          </div>
                          {voiceRes.spokenBanglaPron && (
                            <div className="text-emerald-800 dark:text-emerald-300 font-medium mt-0.5">
                              {voiceRes.spokenBanglaPron}
                            </div>
                          )}
                        </div>
                        <div>
                          <div className="font-bold text-slate-500 dark:text-emerald-100/60 mb-0.5">
                            {lang === "bn" ? "সঠিক উচ্চারণ (লক্ষ্য):" : "Target Pronunciation:"}
                          </div>
                          <div className="text-emerald-900 dark:text-emerald-200 font-medium">
                            {banglaPron}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Word-by-word pronunciation status */}
                    <div className="flex flex-wrap gap-1.5 justify-end font-arabic text-lg" dir="rtl">
                      {voiceRes.wordResults.map((wr, idx) => (
                        <span
                          key={idx}
                          className={`px-2 py-0.5 rounded-lg ${
                            wr.exact
                              ? "bg-emerald-600/15 text-emerald-900 dark:text-emerald-200"
                              : wr.matched
                              ? "bg-amber-500/20 text-amber-900 dark:text-amber-200"
                              : "bg-red-500/15 text-red-700 dark:text-red-300"
                          }`}
                          title={
                            wr.exact
                              ? "Exact pronunciation"
                              : wr.matched
                              ? "Close — refine Makhraj"
                              : "Needs correction"
                          }
                        >
                          {wr.word}
                        </span>
                      ))}
                    </div>

                    {/* Specific Makhraj Tips */}
                    {(lang === "bn" ? voiceRes.makhrajTipsBn : voiceRes.makhrajTipsEn).length > 0 && (
                      <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-500/25 text-xs space-y-1">
                        <div className="font-bold text-amber-900 dark:text-amber-200">
                          {lang === "bn" ? "মাখরাজ ও উচ্চারণ পরামর্শ:" : "Makhraj Pronunciation Tips:"}
                        </div>
                        <ul className="space-y-0.5 text-amber-950 dark:text-amber-100">
                          {(lang === "bn" ? voiceRes.makhrajTipsBn : voiceRes.makhrajTipsEn).map(
                            (tip) => (
                              <li key={tip}>• {tip}</li>
                            )
                          )}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {/* Translations */}
                {showTranslation && (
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
                )}

                {/* Tafsir */}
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

      {/* Previous / Next Surah Navigation */}
      <div className="flex items-center justify-between gap-3 pt-2">
        {surah.number > 1 ? (
          <Link
            href={`/quran/surah/${SURAH_LIST[surah.number - 2].slug}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 hover:border-emerald-600/30 text-xs sm:text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>
              {lang === "bn"
                ? SURAH_LIST[surah.number - 2].nameBangla
                : SURAH_LIST[surah.number - 2].nameEnglish}
            </span>
          </Link>
        ) : (
          <div />
        )}

        {surah.number < 114 && (
          <Link
            href={`/quran/surah/${SURAH_LIST[surah.number].slug}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold"
          >
            <span>
              {lang === "bn"
                ? SURAH_LIST[surah.number].nameBangla
                : SURAH_LIST[surah.number].nameEnglish}
            </span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>

      {/* Floating Sticky Audio Auto-Player Bar */}
      {playingAyah !== null && activeIdx !== -1 && (
        <div className="fixed bottom-18 xl:bottom-5 inset-x-0 z-40 px-4 pointer-events-none">
          <div className="max-w-2xl mx-auto pointer-events-auto rounded-2xl bg-emerald-950/95 dark:bg-[#0a1914]/95 text-white border border-emerald-500/30 shadow-2xl backdrop-blur-md px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-xs text-amber-300 font-semibold truncate">
                {lang === "bn" ? surah.nameBangla : surah.nameEnglish} •{" "}
                {surah.number}:{playingAyah}
              </div>
              <div className="text-[11px] text-emerald-100/70">
                {autoPlay
                  ? lang === "bn"
                    ? "অটো-প্লে চালু (একটার পর একটা)"
                    : "Continuous Auto-Play Active"
                  : lang === "bn"
                  ? "সিঙ্গেল আয়াত"
                  : "Single Ayah"}
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => playAyahByIndex(activeIdx - 1)}
                disabled={activeIdx <= 0}
                className="p-2 rounded-xl hover:bg-white/10 disabled:opacity-30"
                title="Previous Ayah"
              >
                <SkipBack className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handlePlayToggle(ayahs[activeIdx])}
                className="p-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950"
                title={isPaused ? "Resume" : "Pause"}
              >
                {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => playAyahByIndex(activeIdx + 1)}
                disabled={activeIdx >= ayahs.length - 1}
                className="p-2 rounded-xl hover:bg-white/10 disabled:opacity-30"
                title="Next Ayah"
              >
                <SkipForward className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setRepeatAyah((r) => !r)}
                className={`p-2 rounded-xl ${repeatAyah ? "bg-emerald-600 text-white" : "hover:bg-white/10 text-white/70"}`}
                title="Repeat Current Ayah"
              >
                <Repeat className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setAutoPlay((a) => !a)}
                className={`px-2 py-1 rounded-lg text-[11px] font-semibold ${
                  autoPlay ? "bg-emerald-600 text-white" : "bg-white/10 text-white/70"
                }`}
              >
                Auto
              </button>
              <button
                type="button"
                onClick={stopAudio}
                className="p-2 rounded-xl hover:bg-white/10 text-white/70"
                title="Close Player"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
