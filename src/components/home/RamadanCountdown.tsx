"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, MoonStar, Sunrise, Sunset } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { calculatePrayerTimes } from "@/lib/services/prayer";

function hijriParts(date: Date): { month: number; day: number } {
  const parts = new Intl.DateTimeFormat("en-u-ca-islamic", {
    month: "numeric",
    day: "numeric",
  }).formatToParts(date);
  return {
    month: Number(parts.find((p) => p.type === "month")?.value || 0),
    day: Number(parts.find((p) => p.type === "day")?.value || 0),
  };
}

function findNextRamadanStart(from: Date): Date | null {
  const start = new Date(from);
  start.setHours(0, 0, 0, 0);
  for (let i = 0; i < 400; i++) {
    const d = new Date(start.getTime() + i * 86400000);
    const { month, day } = hijriParts(d);
    if (month === 9 && day === 1) return d;
  }
  return null;
}

/**
 * Ramadan countdown + today's Sehri/Iftar times — the card everyone
 * checks daily as Ramadan approaches and throughout the month.
 */
export function RamadanCountdown({ variant = "full" }: { variant?: "full" | "compact" }) {
  const { lang, location, prayerSettings } = useApp();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const dayKey = now.toDateString();
  const today = useMemo(
    () => calculatePrayerTimes(location.lat, location.lng, new Date(dayKey), prayerSettings),
    [location.lat, location.lng, prayerSettings, dayKey]
  );

  const hijri = hijriParts(now);
  const inRamadan = hijri.month === 9;
  const ramadanStart = useMemo(
    () => (inRamadan ? null : findNextRamadanStart(new Date(dayKey))),
    [inRamadan, dayKey]
  );
  const diffMs = ramadanStart ? Math.max(0, ramadanStart.getTime() - now.getTime()) : 0;
  const days = Math.floor(diffMs / 86400000);
  const hours = Math.floor((diffMs % 86400000) / 3600000);
  const minutes = Math.floor((diffMs % 3600000) / 60000);
  const seconds = Math.floor((diffMs % 60000) / 1000);

  const fmt = (d: Date) =>
    d.toLocaleTimeString(lang === "bn" ? "bn-BD" : "en-US", {
      hour: "numeric",
      minute: "2-digit",
    });

  const units = [
    { value: days, label: lang === "bn" ? "দিন" : "Days" },
    { value: hours, label: lang === "bn" ? "ঘণ্টা" : "Hours" },
    { value: minutes, label: lang === "bn" ? "মিনিট" : "Mins" },
    { value: seconds, label: lang === "bn" ? "সেকেন্ড" : "Secs" },
  ];

  if (variant === "compact") {
    const pad = (n: number) => String(n).padStart(2, "0");
    return (
      <Link
        href="/ramadan"
        className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-emerald-800 to-emerald-700 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-800/25 ring-1 ring-amber-300/40 transition-all hover:-translate-y-px hover:shadow-xl"
        suppressHydrationWarning
      >
        <MoonStar className="h-4 w-4 text-amber-300" />
        {inRamadan ? (
          <span>
            {lang === "bn" ? `রমজান চলছে — আজ ${hijri.day} রমজান` : `Ramadan is here — Day ${hijri.day}`}
          </span>
        ) : (
          <span>
            {lang === "bn" ? "রমজান আসছে" : "Ramadan in"} — {days}{" "}
            {lang === "bn" ? "দিন" : "days"},{" "}
            <span className="tabular-nums text-amber-300">
              {pad(hours)}:{pad(minutes)}:{pad(seconds)}
            </span>
          </span>
        )}
        <ArrowRight className="h-3.5 w-3.5 text-emerald-100/80" />
      </Link>
    );
  }

  return (
    <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-800 via-emerald-900 to-[#022c22] text-white shadow-lg">
      <div className="grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-2 lg:items-center">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-amber-300 ring-1 ring-amber-300/40">
            <MoonStar className="h-3.5 w-3.5" />
            {inRamadan
              ? lang === "bn"
                ? `রমজান চলছে — আজ ${hijri.day} রমজান`
                : `Ramadan is here — Day ${hijri.day}`
              : lang === "bn"
              ? "রমজান আসছে"
              : "Ramadan is coming"}
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            {inRamadan
              ? lang === "bn"
                ? "রমজান মুবারক 🌙"
                : "Ramadan Mubarak 🌙"
              : lang === "bn"
              ? "পবিত্র রমজানের কাউন্টডাউন"
              : "Countdown to Ramadan"}
          </h2>
          {!inRamadan && (
            <div className="flex gap-2" suppressHydrationWarning>
              {units.map((u) => (
                <div
                  key={u.label}
                  className="min-w-16 rounded-2xl bg-white/10 px-3 py-2.5 text-center ring-1 ring-white/15 backdrop-blur"
                >
                  <div className="text-2xl font-extrabold tabular-nums text-amber-300">
                    {String(u.value).padStart(2, "0")}
                  </div>
                  <div className="text-[11px] font-medium text-emerald-100/80">{u.label}</div>
                </div>
              ))}
            </div>
          )}
          <Link
            href="/ramadan"
            className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-emerald-950 shadow-lg transition-all hover:-translate-y-px hover:bg-amber-300"
          >
            {lang === "bn" ? "রমজান সঙ্গী খুলুন" : "Open Ramadan Companion"}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-3xl bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
              <Sunrise className="h-4 w-4" />
              {lang === "bn" ? "সেহরির শেষ সময়" : "Sehri ends"}
            </div>
            <div className="mt-2 text-2xl font-extrabold tabular-nums" suppressHydrationWarning>
              {fmt(today.Fajr)}
            </div>
            <div className="mt-1 text-xs text-emerald-100/75">
              {lang === "bn" ? location.nameBn : location.name}
            </div>
          </div>
          <div className="rounded-3xl bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
              <Sunset className="h-4 w-4" />
              {lang === "bn" ? "ইফতারের সময়" : "Iftar time"}
            </div>
            <div className="mt-2 text-2xl font-extrabold tabular-nums" suppressHydrationWarning>
              {fmt(today.Maghrib)}
            </div>
            <div className="mt-1 text-xs text-emerald-100/75">
              {lang === "bn" ? location.nameBn : location.name}
            </div>
          </div>
          <p className="col-span-2 text-[11px] leading-relaxed text-emerald-100/65">
            {lang === "bn"
              ? "রমজানের তারিখ চাঁদ দেখার উপর নির্ভরশীল; কাউন্টডাউন আনুমানিক হিজরি হিসাব অনুযায়ী।"
              : "Ramadan dates depend on moon sighting; the countdown follows the calculated Hijri calendar."}
          </p>
        </div>
      </div>
    </section>
  );
}
