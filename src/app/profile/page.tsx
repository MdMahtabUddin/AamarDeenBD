"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, LogOut, Bookmark, MapPin, ShieldCheck } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";

export default function ProfilePage() {
  const { lang, user, logout, location, prayerSettings, bookmarks } = useApp();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  if (!user) {
    return (
      <div className="max-w-lg mx-auto py-12 text-center space-y-4 animate-fade-up">
        <User className="w-12 h-12 text-emerald-700 mx-auto" />
        <h1 className="text-xl font-bold">
          {lang === "bn" ? "আপনি এখনো লগইন করেননি" : "You are not signed in"}
        </h1>
        <p className="text-sm text-slate-500">
          {lang === "bn"
            ? "আপনার বুকমার্ক ও অগ্রগতি অ্যাকাউন্টে সিঙ্ক করতে লগইন করুন।"
            : "Sign in to sync your bookmarks, Dhikr, and Amal history."}
        </p>
        <Link
          href="/login"
          className="inline-block px-5 py-2.5 rounded-xl bg-emerald-700 text-white text-sm font-semibold"
        >
          {lang === "bn" ? "লগইন করুন" : "Sign In"}
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-up">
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
    </div>
  );
}
