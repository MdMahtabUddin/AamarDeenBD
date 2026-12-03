"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, LogOut, Bookmark, MapPin, ShieldCheck, Trash2, ArrowRight } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { SURAH_LIST } from "@/lib/services/quran";
import { VERIFIED_DUAS } from "@/lib/services/dua";
import { VERIFIED_HADITHS } from "@/lib/services/hadith";

export default function ProfilePage() {
  const { lang, user, logout, location, prayerSettings, bookmarks, toggleBookmark } = useApp();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-up">
      {user ? (
        <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-700 text-white flex items-center justify-center text-xl font-bold">
              {user.name[0]?.toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-bold text-xl">{user.name}</h1>
                {user.role === "ADMIN" && (
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300 text-xs font-semibold">
                    ADMIN
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500">{user.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {user.role === "ADMIN" && (
              <Link
                href="/admin"
                className="px-4 py-2 rounded-xl bg-amber-500 text-emerald-950 text-xs font-bold inline-flex items-center gap-1.5"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Admin Panel</span>
              </Link>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="px-4 py-2 rounded-xl border border-emerald-900/15 hover:bg-red-500/10 hover:text-red-600 text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <LogOut className="w-4 h-4" />
              <span>{lang === "bn" ? "লগআউট" : "Sign Out"}</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <User className="w-10 h-10 text-emerald-700 dark:text-emerald-400" />
            <div>
              <h1 className="text-lg font-bold">
                {lang === "bn" ? "অতিথি প্রোফাইল" : "Guest Profile"}
              </h1>
              <p className="text-xs text-slate-500">
                {lang === "bn"
                  ? "আপনার বুকমার্ক ও আমল অ্যাকাউন্টে সিঙ্ক করতে লগইন করুন।"
                  : "Sign in to sync your bookmarks, Dhikr, and Amal history across devices."}
              </p>
            </div>
          </div>
          <Link
            href="/login"
            className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold shrink-0"
          >
            {lang === "bn" ? "লগইন করুন" : "Sign In"}
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 p-5 space-y-2">
          <div className="flex items-center gap-2 font-bold text-sm text-emerald-700 dark:text-emerald-400">
            <MapPin className="w-4 h-4" />
            <span>{lang === "bn" ? "অবস্থান ও নামাজ সেটিংস" : "Location & Prayer Settings"}</span>
          </div>
          <p className="text-sm font-medium">{lang === "bn" ? location.nameBn : location.name}</p>
          <p className="text-xs text-slate-500">
            Method: {prayerSettings.method} • Madhab: {prayerSettings.madhab}
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 p-5 space-y-2">
          <div className="flex items-center gap-2 font-bold text-sm text-amber-600">
            <Bookmark className="w-4 h-4" />
            <span>{lang === "bn" ? "সংরক্ষিত বুকমার্ক" : "Saved Bookmarks"}</span>
          </div>
          <div className="flex gap-4 text-sm">
            <span>Quran: <strong>{bookmarks.quran.length}</strong></span>
            <span>Dua: <strong>{bookmarks.dua.length}</strong></span>
            <span>Hadith: <strong>{bookmarks.hadith.length}</strong></span>
          </div>
        </div>
      </div>

      {/* Saved Bookmarks Viewer */}
      <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 p-6 space-y-5">
        <h2 className="font-bold text-lg flex items-center gap-2">
          <Bookmark className="w-5 h-5 text-amber-600" />
          <span>{lang === "bn" ? "আপনার সংরক্ষিত বুকমার্কসমূহ" : "Your Saved Bookmarks"}</span>
        </h2>

        {bookmarks.quran.length === 0 &&
        bookmarks.dua.length === 0 &&
        bookmarks.hadith.length === 0 ? (
          <p className="text-sm text-slate-500">
            {lang === "bn"
              ? "এখনো কোনো আয়াত, দোয়া বা হাদিস বুকমার্ক করা হয়নি।"
              : "No bookmarked Ayahs, Duas, or Hadiths yet."}
          </p>
        ) : (
          <div className="space-y-4">
            {bookmarks.quran.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  Quran ({bookmarks.quran.length})
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {bookmarks.quran.map((bm) => {
                    const [sNum, aNum] = bm.split(":").map(Number);
                    const surah = SURAH_LIST.find((s) => s.number === sNum);
                    if (!surah) return null;
                    return (
                      <div
                        key={bm}
                        className="flex items-center justify-between p-3 rounded-xl border border-emerald-900/10 bg-emerald-50/30 dark:bg-emerald-950/30 text-sm"
                      >
                        <Link
                          href={`/quran/surah/${surah.slug}`}
                          className="font-semibold hover:underline flex items-center gap-1.5"
                        >
                          <span>
                            {lang === "bn" ? surah.nameBangla : surah.nameEnglish} ({sNum}:{aNum})
                          </span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => toggleBookmark("quran", bm)}
                          className="p-1 text-slate-400 hover:text-red-500"
                          title="Remove"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {bookmarks.dua.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                  Dua ({bookmarks.dua.length})
                </div>
                <div className="space-y-2">
                  {bookmarks.dua.map((id) => {
                    const dua = VERIFIED_DUAS.find((d) => d.id === id);
                    if (!dua) return null;
                    return (
                      <div
                        key={id}
                        className="flex items-center justify-between p-3 rounded-xl border border-emerald-900/10 bg-emerald-50/30 dark:bg-emerald-950/30 text-sm"
                      >
                        <Link href={`/dua/${dua.slug}`} className="font-semibold hover:underline">
                          {lang === "bn" ? dua.titleBn : dua.titleEn}
                        </Link>
                        <button
                          type="button"
                          onClick={() => toggleBookmark("dua", id)}
                          className="p-1 text-slate-400 hover:text-red-500"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {bookmarks.hadith.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  Hadith ({bookmarks.hadith.length})
                </div>
                <div className="space-y-2">
                  {bookmarks.hadith.map((id) => {
                    const h = VERIFIED_HADITHS.find((x) => x.id === id);
                    if (!h) return null;
                    return (
                      <div
                        key={id}
                        className="flex items-center justify-between p-3 rounded-xl border border-emerald-900/10 bg-emerald-50/30 dark:bg-emerald-950/30 text-sm"
                      >
                        <Link href="/hadith" className="font-semibold hover:underline truncate mr-2">
                          {h.collection} #{h.hadithNumber} — {lang === "bn" ? h.bangla : h.english}
                        </Link>
                        <button
                          type="button"
                          onClick={() => toggleBookmark("hadith", id)}
                          className="p-1 text-slate-400 hover:text-red-500 shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
