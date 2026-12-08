"use client";

import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from "react";
import { usePathname } from "next/navigation";
import { dictionaries, Dictionary } from "@/lib/i18n";
import { Language, LocationConfig, PrayerSettings, UserSession } from "@/lib/types";
import { getNextPrayerInfo } from "@/lib/services/prayer";

export const DEFAULT_LOCATION: LocationConfig = {
  name: "Dhaka, Bangladesh",
  nameBn: "ঢাকা, বাংলাদেশ",
  city: "Dhaka",
  country: "Bangladesh",
  lat: 23.8103,
  lng: 90.4125,
};

export const DEFAULT_PRAYER_SETTINGS: PrayerSettings = {
  method: "Karachi",
  madhab: "Hanafi",
  highLatitude: "MiddleOfTheNight",
  notificationsEnabled: false,
  notifyBeforeMinutes: 10,
};

interface AppContextValue {
  lang: Language;
  setLang: (l: Language) => void;
  t: Dictionary;
  theme: "light" | "dark";
  toggleTheme: () => void;
  location: LocationConfig;
  setLocation: (loc: LocationConfig) => void;
  prayerSettings: PrayerSettings;
  setPrayerSettings: (settings: PrayerSettings) => void;
  user: UserSession | null;
  refreshUser: () => Promise<void>;
  logout: () => Promise<void>;
  bookmarks: {
    quran: string[];
    dua: string[];
    hadith: string[];
  };
  toggleBookmark: (type: "quran" | "dua" | "hadith", id: string) => void;
  isBookmarked: (type: "quran" | "dua" | "hadith", id: string) => boolean;
  reportContext: string | null;
  openReportModal: (context: string) => void;
  closeReportModal: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

function readStorageJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("bn");
  const [theme, setThemeState] = useState<"light" | "dark">("light");
  const [location, setLocationState] = useState<LocationConfig>(DEFAULT_LOCATION);
  const [prayerSettings, setPrayerSettingsState] = useState<PrayerSettings>(DEFAULT_PRAYER_SETTINGS);
  const [user, setUser] = useState<UserSession | null>(null);
  const [bookmarks, setBookmarks] = useState<{ quran: string[]; dua: string[]; hadith: string[] }>({
    quran: [],
    dua: [],
    hadith: [],
  });
  const [reportContext, setReportContext] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const notifiedPrayersRef = useRef<Set<string>>(new Set());
  const lastTrackedPathRef = useRef<string | null>(null);
  const pathname = usePathname();

  const refreshUser = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user ?? null);
        if (data.preferences) {
          if (data.preferences.location) setLocationState(data.preferences.location);
          if (data.preferences.prayerSettings) setPrayerSettingsState(data.preferences.prayerSettings);
          if (data.preferences.bookmarks) setBookmarks(data.preferences.bookmarks);
        }
      }
    } catch {
      // Ignore offline/network error
    }
  }, []);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      const savedLang = localStorage.getItem("amardeen_lang") as Language | null;
      if (savedLang === "bn" || savedLang === "en") setLangState(savedLang);

      const savedTheme = localStorage.getItem("amardeen_theme") as "light" | "dark" | null;
      if (savedTheme === "dark" || savedTheme === "light") {
        setThemeState(savedTheme);
        document.documentElement.classList.toggle("dark", savedTheme === "dark");
      }

      setLocationState(readStorageJson("amardeen_location", DEFAULT_LOCATION));
      setPrayerSettingsState(readStorageJson("amardeen_prayer_settings", DEFAULT_PRAYER_SETTINGS));
      setBookmarks(
        readStorageJson("amardeen_bookmarks", {
          quran: [],
          dua: [],
          hadith: [],
        })
      );
      setHydrated(true);
      void refreshUser();
    });

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    return () => {
      active = false;
    };
  }, [refreshUser]);

  // Prayer notification scheduler when user enables alerts
  useEffect(() => {
    if (!prayerSettings.notificationsEnabled || typeof Notification === "undefined") return;
    if (Notification.permission !== "granted") return;

    const checkPrayerAlert = () => {
      const now = new Date();
      const info = getNextPrayerInfo(location.lat, location.lng, now, prayerSettings);
      const minsLeft = Math.floor(info.remainingMs / 60000);
      const todayKey = `${now.toISOString().slice(0, 10)}_${info.next}`;
      if (minsLeft <= prayerSettings.notifyBeforeMinutes && !notifiedPrayersRef.current.has(todayKey)) {
        notifiedPrayersRef.current.add(todayKey);
        const prayerLabel = dictionaries[lang].prayers[info.next];
        const title = lang === "bn" ? `${prayerLabel} নামাজের সময় আসন্ন` : `${prayerLabel} prayer time is approaching`;
        const body =
          lang === "bn"
            ? `${minsLeft} মিনিট পর ${prayerLabel}-এর ওয়াক্ত শুরু হবে (${location.nameBn})।`
            : `${prayerLabel} begins in ${minsLeft} minutes (${location.name}).`;
        try {
          new Notification(title, { body, icon: "/icon.svg" });
        } catch {}
      }
    };

    checkPrayerAlert();
    const timer = setInterval(checkPrayerAlert, 30000);
    return () => clearInterval(timer);
  }, [prayerSettings, location, lang]);

  // Track page visits for Admin Analytics (non-blocking)
  useEffect(() => {
    if (!hydrated || !pathname) return;
    if (pathname.startsWith("/admin")) return;
    if (lastTrackedPathRef.current === pathname) return;
    lastTrackedPathRef.current = pathname;

    let visitorId = localStorage.getItem("amardeen_visitor_id");
    if (!visitorId) {
      visitorId =
        typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
          ? crypto.randomUUID()
          : `v-${Math.random().toString(36).slice(2)}-${Date.now()}`;
      localStorage.setItem("amardeen_visitor_id", visitorId);
    }

    fetch("/api/analytics/visit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        path: pathname,
        visitorId,
        appCity: location.name,
      }),
    }).catch(() => {});
  }, [hydrated, pathname, location.name]);

  const syncPreferences = useCallback(
    async (payload: Record<string, unknown>) => {
      if (!user) return;
      try {
        await fetch("/api/user/preferences", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } catch {}
    },
    [user]
  );

  const setLang = (l: Language) => {
    setLangState(l);
    localStorage.setItem("amardeen_lang", l);
    document.documentElement.lang = l;
  };

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setThemeState(next);
    localStorage.setItem("amardeen_theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
  };

  const setLocation = (loc: LocationConfig) => {
    setLocationState(loc);
    localStorage.setItem("amardeen_location", JSON.stringify(loc));
    syncPreferences({ location: loc });
  };

  const setPrayerSettings = (settings: PrayerSettings) => {
    setPrayerSettingsState(settings);
    localStorage.setItem("amardeen_prayer_settings", JSON.stringify(settings));
    syncPreferences({ prayerSettings: settings });
  };

  const toggleBookmark = (type: "quran" | "dua" | "hadith", id: string) => {
    setBookmarks((prev) => {
      const list = prev[type];
      const exists = list.includes(id);
      const updated = {
        ...prev,
        [type]: exists ? list.filter((x) => x !== id) : [...list, id],
      };
      localStorage.setItem("amardeen_bookmarks", JSON.stringify(updated));
      syncPreferences({ bookmarks: updated });
      return updated;
    });
  };

  const isBookmarked = (type: "quran" | "dua" | "hadith", id: string) => {
    if (!hydrated) return false;
    return bookmarks[type].includes(id);
  };

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        t: dictionaries[lang],
        theme,
        toggleTheme,
        location,
        setLocation,
        prayerSettings,
        setPrayerSettings,
        user,
        refreshUser,
        logout,
        bookmarks,
        toggleBookmark,
        isBookmarked,
        reportContext,
        openReportModal: (ctx) => setReportContext(ctx),
        closeReportModal: () => setReportContext(null),
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
