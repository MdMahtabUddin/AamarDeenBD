"use client";

import React, { useEffect, useState } from "react";
import { MapPin, Compass, Settings2, CalendarDays } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { PrayerCard } from "@/components/prayer/PrayerCard";
import {
  BANGLADESH_CITIES,
  calculatePrayerTimes,
  formatTime,
} from "@/lib/services/prayer";
import {
  CalculationMethodKey,
  HighLatitudeKey,
  LocationConfig,
  MadhabKey,
} from "@/lib/types";

export function PrayerTimesView({ initialCity }: { initialCity?: LocationConfig }) {
  const { lang, t, location, setLocation, prayerSettings, setPrayerSettings } = useApp();
  const [tab, setTab] = useState<"today" | "tomorrow" | "monthly">("today");
  const [detecting, setDetecting] = useState(false);
  const [locError, setLocError] = useState<string | null>(null);

  useEffect(() => {
    if (initialCity) {
      setLocation(initialCity);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialCity?.city]);

  const detectLocation = () => {
    if (!navigator.geolocation) {
      setLocError(lang === "bn" ? "আপনার ব্রাউজারে লোকেশন সাপোর্ট নেই" : "Geolocation not supported");
      return;
    }
    setDetecting(true);
    setLocError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          name: `GPS (${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)})`,
          nameBn: `বর্তমান অবস্থান (${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)})`,
          city: "Current Location",
          country: "",
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setDetecting(false);
      },
      () => {
        setLocError(
          lang === "bn"
            ? "লোকেশন অনুমতি পাওয়া যায়নি। তালিকা থেকে শহর নির্বাচন করুন।"
            : "Location permission denied. Please choose a city manually."
        );
        setDetecting(false);
      }
    );
  };

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowTimes = calculatePrayerTimes(location.lat, location.lng, tomorrow, prayerSettings);

  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const monthlyRows = Array.from({ length: daysInMonth }).map((_, idx) => {
    const d = new Date(today.getFullYear(), today.getMonth(), idx + 1);
    return {
      date: d,
      times: calculatePrayerTimes(location.lat, location.lng, d, prayerSettings),
    };
  });

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-emerald-950 dark:text-emerald-50">
            🕌 {t.nav.prayer}
          </h1>
          <p className="text-sm text-slate-600 dark:text-emerald-100/70">
            {lang === "bn" ? location.nameBn : location.name}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={detectLocation}
            disabled={detecting}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors disabled:opacity-50"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>
              {detecting
                ? t.common.loading
                : lang === "bn"
                ? "আমার অবস্থান শনাক্ত করুন"
                : "Detect My Location"}
            </span>
          </button>

          <select
            value={
              Object.entries(BANGLADESH_CITIES).find(
                ([, c]) => Math.abs(c.lat - location.lat) < 0.05 && Math.abs(c.lng - location.lng) < 0.05
              )?.[0] || ""
            }
            onChange={(e) => {
              const city = BANGLADESH_CITIES[e.target.value];
              if (city) setLocation(city);
            }}
            className="px-3 py-2 rounded-xl border border-emerald-900/15 dark:border-emerald-400/20 bg-white dark:bg-[#0d1c16] text-xs font-medium"
          >
            <option value="" disabled>
              {lang === "bn" ? "শহর নির্বাচন করুন" : "Select City"}
            </option>
            {Object.entries(BANGLADESH_CITIES).map(([slug, c]) => (
              <option key={slug} value={slug}>
                {lang === "bn" ? c.nameBn : c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {locError && (
        <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-800 dark:text-amber-300 flex items-center gap-2">
          <MapPin className="w-4 h-4 shrink-0" />
          <span>{locError}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex items-center gap-2">
        {(
          [
            { key: "today", bn: "আজকের সময়", en: "Today" },
            { key: "tomorrow", bn: "আগামীকাল", en: "Tomorrow" },
            { key: "monthly", bn: "মাসিক ক্যালেন্ডার", en: "Monthly Calendar" },
          ] as const
        ).map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setTab(item.key)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
              tab === item.key
                ? "bg-emerald-700 text-white"
                : "bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15"
            }`}
          >
            {lang === "bn" ? item.bn : item.en}
          </button>
        ))}
      </div>

      {tab === "today" && <PrayerCard />}

      {tab === "tomorrow" && (
        <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-6 shadow-xs space-y-4">
          <h2 className="font-bold text-lg">
            {lang === "bn" ? "আগামীকালের নামাজের সময়সূচি" : "Tomorrow's Prayer Times"} —{" "}
            {tomorrow.toLocaleDateString(lang === "bn" ? "bn-BD" : "en-US")}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {(["Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha"] as const).map((p) => (
              <div
                key={p}
                className="p-4 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/40 border border-emerald-900/10"
              >
                <div className="text-xs text-slate-500 dark:text-emerald-100/60 mb-1">
                  {t.prayers[p]}
                </div>
                <div className="font-bold text-base">{formatTime(tomorrowTimes[p], lang)}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "monthly" && (
        <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-5 sm:p-6 shadow-xs overflow-x-auto">
          <div className="flex items-center gap-2 font-bold text-base mb-4">
            <CalendarDays className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
            <span>
              {today.toLocaleDateString(lang === "bn" ? "bn-BD" : "en-US", {
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>
          <table className="w-full text-xs sm:text-sm text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-emerald-900/10 dark:border-emerald-400/15 text-slate-500">
                <th className="py-2.5 px-2">{lang === "bn" ? "তারিখ" : "Date"}</th>
                <th className="py-2.5 px-2">{t.prayers.Fajr}</th>
                <th className="py-2.5 px-2">{t.prayers.Sunrise}</th>
                <th className="py-2.5 px-2">{t.prayers.Dhuhr}</th>
                <th className="py-2.5 px-2">{t.prayers.Asr}</th>
                <th className="py-2.5 px-2">{t.prayers.Maghrib}</th>
                <th className="py-2.5 px-2">{t.prayers.Isha}</th>
              </tr>
            </thead>
            <tbody>
              {monthlyRows.map(({ date, times }) => {
                const isToday = date.getDate() === today.getDate();
                return (
                  <tr
                    key={date.toISOString()}
                    className={`border-b border-emerald-900/5 dark:border-emerald-400/5 ${
                      isToday ? "bg-emerald-50 dark:bg-emerald-950/60 font-semibold" : ""
                    }`}
                  >
                    <td className="py-2.5 px-2">
                      {date.toLocaleDateString(lang === "bn" ? "bn-BD" : "en-US", {
                        day: "numeric",
                        month: "short",
                      })}
                    </td>
                    <td className="py-2.5 px-2">{formatTime(times.Fajr, lang)}</td>
                    <td className="py-2.5 px-2">{formatTime(times.Sunrise, lang)}</td>
                    <td className="py-2.5 px-2">{formatTime(times.Dhuhr, lang)}</td>
                    <td className="py-2.5 px-2">{formatTime(times.Asr, lang)}</td>
                    <td className="py-2.5 px-2">{formatTime(times.Maghrib, lang)}</td>
                    <td className="py-2.5 px-2">{formatTime(times.Isha, lang)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Calculation Settings */}
      <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-2 font-bold text-base">
          <Settings2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
          <span>{lang === "bn" ? "হিসাব পদ্ধতি ও সেটিংস" : "Calculation Settings"}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <label className="space-y-1.5">
            <span className="text-xs text-slate-500">
              {lang === "bn" ? "গণনা পদ্ধতি (Method)" : "Calculation Method"}
            </span>
            <select
              value={prayerSettings.method}
              onChange={(e) =>
                setPrayerSettings({
                  ...prayerSettings,
                  method: e.target.value as CalculationMethodKey,
                })
              }
              className="w-full px-3 py-2.5 rounded-xl border border-emerald-900/15 dark:border-emerald-400/20 bg-emerald-50/30 dark:bg-emerald-950/30"
            >
              <option value="Karachi">University of Islamic Sciences, Karachi (BD Standard)</option>
              <option value="MuslimWorldLeague">Muslim World League</option>
              <option value="UmmAlQura">Umm al-Qura University, Makkah</option>
              <option value="Egyptian">Egyptian General Authority</option>
              <option value="NorthAmerica">ISNA (North America)</option>
              <option value="Singapore">Singapore / MUIS</option>
            </select>
          </label>

          <label className="space-y-1.5">
            <span className="text-xs text-slate-500">
              {lang === "bn" ? "মাযহাব (আসরের সময়)" : "Madhab (Asr Juristic)"}
            </span>
            <select
              value={prayerSettings.madhab}
              onChange={(e) =>
                setPrayerSettings({ ...prayerSettings, madhab: e.target.value as MadhabKey })
              }
              className="w-full px-3 py-2.5 rounded-xl border border-emerald-900/15 dark:border-emerald-400/20 bg-emerald-50/30 dark:bg-emerald-950/30"
            >
              <option value="Hanafi">Hanafi (হানাফী)</option>
              <option value="Shafi">Shafi / Standard (শাফেয়ী / জমহুর)</option>
            </select>
          </label>

          <label className="space-y-1.5">
            <span className="text-xs text-slate-500">
              {lang === "bn" ? "উচ্চ অক্ষাংশ সমন্বয়" : "High Latitude Adjustment"}
            </span>
            <select
              value={prayerSettings.highLatitude}
              onChange={(e) =>
                setPrayerSettings({
                  ...prayerSettings,
                  highLatitude: e.target.value as HighLatitudeKey,
                })
              }
              className="w-full px-3 py-2.5 rounded-xl border border-emerald-900/15 dark:border-emerald-400/20 bg-emerald-50/30 dark:bg-emerald-950/30"
            >
              <option value="MiddleOfTheNight">Middle of the Night</option>
              <option value="SeventhOfTheNight">Seventh of the Night</option>
              <option value="TwilightAngle">Twilight Angle</option>
            </select>
          </label>
        </div>
      </div>
    </div>
  );
}
