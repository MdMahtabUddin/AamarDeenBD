"use client";

import React, { useEffect, useState } from "react";
import { Download, MoonStar, X } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISS_KEY = "amardeen_install_dismissed_at";
const DISMISS_DAYS = 7;

/**
 * Friendly "Install AmarDeen app" banner (PWA) so users can keep prayer
 * times, Quran and dua one tap away on their home screen.
 */
export function InstallPrompt() {
  const { lang } = useApp();
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const dismissedAt = Number(localStorage.getItem(DISMISS_KEY) || 0);
    if (Date.now() - dismissedAt < DISMISS_DAYS * 86400000) return;
    if (window.matchMedia("(display-mode: standalone)").matches) return;

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
      setVisible(true);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  if (!visible || !deferred) return null;

  const dismiss = () => {
    localStorage.setItem(DISMISS_KEY, String(Date.now()));
    setVisible(false);
  };

  const install = async () => {
    await deferred.prompt();
    const choice = await deferred.userChoice.catch(() => null);
    if (choice?.outcome === "accepted") setVisible(false);
    else dismiss();
  };

  return (
    <div className="fixed bottom-20 sm:bottom-6 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 animate-fade-up">
      <div className="flex items-center gap-3 rounded-3xl border border-emerald-900/10 bg-white/95 p-4 shadow-2xl shadow-emerald-950/25 backdrop-blur-xl dark:border-emerald-400/20 dark:bg-[#0d1c16]/95">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 via-emerald-700 to-emerald-950 text-amber-300 shadow-lg shadow-emerald-700/30 ring-1 ring-amber-300/50">
          <MoonStar className="h-6 w-6" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-sm font-bold text-emerald-950 dark:text-emerald-50">
            {lang === "bn" ? "AmarDeen অ্যাপ ইনস্টল করুন" : "Install the AmarDeen app"}
          </div>
          <div className="text-xs text-slate-500 dark:text-emerald-100/65">
            {lang === "bn"
              ? "নামাজ, কুরআন ও দোয়া হোম স্ক্রিন থেকে এক ট্যাপে"
              : "Prayer, Quran & dua one tap from your home screen"}
          </div>
        </div>
        <button
          type="button"
          onClick={install}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-700 to-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-emerald-700/30 transition-all hover:-translate-y-px"
        >
          <Download className="h-3.5 w-3.5" />
          {lang === "bn" ? "ইনস্টল" : "Install"}
        </button>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss"
          className="shrink-0 rounded-full p-1.5 text-slate-400 transition-colors hover:bg-emerald-50 hover:text-slate-700 dark:hover:bg-emerald-950/60"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
