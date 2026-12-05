"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { MapPin, Clock, ArrowRight, Bell, BellOff } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import {
  formatCountdown,
  formatTime,
  getGregorianDateString,
  getHijriDateString,
  getNextPrayerInfo,
  PrayerName,
} from "@/lib/services/prayer";

export function PrayerCard({ compact = false }: { compact?: boolean }) {
  const { lang, t, location, prayerSettings, setPrayerSettings } = useApp();
  const [now, setNow] = useState<Date>(() => new Date());
  const [notifyStatus, setNotifyStatus] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const info = getNextPrayerInfo(location.lat, location.lng, now, prayerSettings);
  const prayerOrder: { key: PrayerName; icon: string }[] = [
    { key: "Fajr", icon: "🌅" },
    { key: "Sunrise", icon: "☀️" },
    { key: "Dhuhr", icon: "🕛" },
    { key: "Asr", icon: "🌤️" },
    { key: "Maghrib", icon: "🌇" },
    { key: "Isha", icon: "🌙" },
  ];

  const toggleNotifications = async () => {
    setNotifyStatus(null);
    const nextEnabled = !prayerSettings.notificationsEnabled;
    if (nextEnabled && typeof Notification !== "undefined" && Notification.permission !== "granted") {
      try {
        const perm = await Notification.requestPermission();
        if (perm !== "granted") {
          setNotifyStatus(
            lang === "bn"
              ? "ব্রাউজারে নোটিফিকেশন অনুমোদিত নয় (ইন-অ্যাপ রিমাইন্ডার চালু রাখা হয়েছে)।"
              : "Browser notifications blocked — in-app prayer reminders enabled."
          );
        }
      } catch {}
    }
    setPrayerSettings({
      ...prayerSettings,
      notificationsEnabled: nextEnabled,
    });
  };

  return (
    <div className="rounded-3xl bg-gradient-to-br from-emerald-800 via-emerald-900 to-[#062e23] text-white p-6 sm:p-8 shadow-xl relative overflow-hidden">
      <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-amber-400/10 blur-2xl pointer-events-none" />
      <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-semibold tracking-wider uppercase">
            <Clock className="w-3.5 h-3.5" />
            <span>{t.home.nextPrayer}</span>
          </div>
          <div className="flex items-baseline gap-4 flex-wrap">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              {t.prayers[info.next]}
            </h2>
            <span className="text-2xl sm:text-3xl font-semibold text-amber-300">
              {formatTime(info.nextTime, lang)}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-emerald-100/90 pt-1">
            <div>
              <span className="opacity-75">{t.home.countdown}: </span>
              <span className="font-mono font-bold text-white text-base" suppressHydrationWarning>
                {formatCountdown(info.remainingMs)}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-amber-300" />
              <span>{lang === "bn" ? location.nameBn : location.name}</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 pt-1" suppressHydrationWarning>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-emerald-50">
              🌙 {getHijriDateString(now, lang)}
            </span>
            <span className="text-xs text-emerald-100/75">{getGregorianDateString(now, lang)}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={toggleNotifications}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-sm font-medium transition-colors"
          >
            {prayerSettings.notificationsEnabled ? (
              <>
                <Bell className="w-4 h-4 text-amber-300" />
                <span>{lang === "bn" ? "নোটিফিকেশন চালু" : "Alerts On"}</span>
              </>
            ) : (
              <>
                <BellOff className="w-4 h-4" />
                <span>{lang === "bn" ? "রিমাইন্ডার চালু করুন" : "Enable Alerts"}</span>
              </>
            )}
          </button>

          {compact && (
            <Link
              href="/prayer-times"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-semibold text-sm transition-colors shadow-md"
            >
              <span>{t.home.viewFullPrayer}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>

      {/* 6 Prayer Times Strip */}
      {notifyStatus && (
        <div className="mt-3 text-xs text-amber-200 bg-black/20 px-3 py-2 rounded-xl">
          {notifyStatus}
        </div>
      )}
      <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {prayerOrder.map((p) => {
          const isNext = info.next === p.key;
          const isCurrent = info.current === p.key;
          return (
            <div
              key={p.key}
              className={`rounded-2xl px-3.5 py-2.5 transition-all ${
                isNext
                  ? "bg-amber-400/20 border border-amber-300/50"
                  : isCurrent
                  ? "bg-white/15 border border-white/20"
                  : "bg-white/5 border border-white/5"
              }`}
            >
              <div className="flex items-center justify-between text-xs text-emerald-100/80 mb-1">
                <span>{t.prayers[p.key]}</span>
                <span>{p.icon}</span>
              </div>
              <div className="font-semibold text-sm sm:text-base">
                {formatTime(info.todayTimes[p.key], lang)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
