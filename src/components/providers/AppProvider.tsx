"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { dictionaries, Dictionary } from "@/lib/i18n";
import { Language, LocationConfig, PrayerSettings, UserSession } from "@/lib/types";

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
    const savedLang = localStorage.getItem("amardeen_lang") as Language | null;
    if (savedLang === "bn" || savedLang === "en") setLangState(savedLang);

    const savedTheme = localStorage.getItem("amardeen_theme") as "light" | "dark" | null;
    if (savedTheme === "dark" || savedTheme === "light") {
      setThemeState(savedTheme);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    }

    const savedLoc = localStorage.getItem("amardeen_location");
    if (savedLoc) {
      try {
        setLocationState(JSON.parse(savedLoc));
      } catch {}
    }

    const savedSettings = localStorage.getItem("amardeen_prayer_settings");
    if (savedSettings) {
      try {
        setPrayerSettingsState(JSON.parse(savedSettings));
      } catch {}
    }

    const savedBookmarks = localStorage.getItem("amardeen_bookmarks");
    if (savedBookmarks) {
      try {
        setBookmarks(JSON.parse(savedBookmarks));
      } catch {}
    }

    setHydrated(true);
    refreshUser();

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, [refreshUser]);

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
