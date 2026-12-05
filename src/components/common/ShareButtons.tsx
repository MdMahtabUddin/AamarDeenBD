"use client";

import React, { useState } from "react";
import { Check, Copy, MessageCircle, Share2 } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";

/**
 * One-tap sharing to WhatsApp / Facebook / copy — the fastest way for
 * daily ayah, dua and hadith to reach family and friends.
 */
export function ShareButtons({ text, title }: { text: string; title: string }) {
  const { lang } = useApp();
  const [copied, setCopied] = useState(false);

  const pageUrl = typeof window !== "undefined" ? window.location.href : "";
  const fullText = `${text}\n\n— AmarDeen (আমার দ্বীন)\n${pageUrl}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable; ignore.
    }
  };

  const nativeShare = async () => {
    if (navigator.share) {
      await navigator.share({ title, text: fullText }).catch(() => {});
    } else {
      await copy();
    }
  };

  const btn =
    "inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-emerald-900/15 dark:border-emerald-400/20 text-xs font-semibold transition-all hover:-translate-y-px hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/50";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <a
        href={`https://wa.me/?text=${encodeURIComponent(fullText)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`${btn} bg-[#25D366]/15 text-[#128C4B] dark:text-[#25D366] hover:bg-[#25D366]/25`}
      >
        <MessageCircle className="w-3.5 h-3.5" />
        WhatsApp
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}&quote=${encodeURIComponent(text)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`${btn} bg-[#1877F2]/10 text-[#1877F2] hover:bg-[#1877F2]/20`}
      >
        <span className="flex h-3.5 w-3.5 items-center justify-center text-[13px] font-extrabold leading-none">f</span>
        Facebook
      </a>
      <button type="button" onClick={copy} className={`${btn} hover:bg-emerald-50 dark:hover:bg-emerald-950/60`}>
        {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
        {copied ? (lang === "bn" ? "কপি হয়েছে" : "Copied") : lang === "bn" ? "কপি করুন" : "Copy"}
      </button>
      <button type="button" onClick={nativeShare} className={`${btn} hover:bg-emerald-50 dark:hover:bg-emerald-950/60`}>
        <Share2 className="w-3.5 h-3.5" />
        {lang === "bn" ? "শেয়ার" : "Share"}
      </button>
    </div>
  );
}
