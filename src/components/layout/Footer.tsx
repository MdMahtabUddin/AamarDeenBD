"use client";

import React from "react";
import Link from "next/link";
import { Flag, ShieldAlert } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";

export function Footer() {
  const { lang, t, openReportModal } = useApp();

  return (
    <footer className="mt-16 border-t border-emerald-900/10 dark:border-emerald-400/10 bg-white dark:bg-[#091510] pb-20 xl:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1 space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🌙</span>
              <div>
                <div className="font-bold text-lg text-emerald-950 dark:text-emerald-50">
                  {t.brand}
                </div>
                <div className="text-xs text-emerald-700 dark:text-emerald-400">
                  {t.brandBn}
                </div>
              </div>
            </div>
            <p className="text-sm text-slate-600 dark:text-emerald-100/70 leading-relaxed">
              {t.tagline}
            </p>
            <button
              type="button"
              onClick={() => openReportModal("General / Footer")}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-400 hover:underline"
            >
              <Flag className="w-3.5 h-3.5" />
              {t.common.reportIncorrect}
            </button>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-3 text-emerald-950 dark:text-emerald-100">
              {lang === "bn" ? "মূল সেবাসমূহ" : "Core Features"}
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-emerald-100/70">
              <li><Link href="/prayer-times" className="hover:text-emerald-700 dark:hover:text-emerald-300">{t.nav.prayer}</Link></li>
              <li><Link href="/quran" className="hover:text-emerald-700 dark:hover:text-emerald-300">{t.nav.quran}</Link></li>
              <li><Link href="/dua" className="hover:text-emerald-700 dark:hover:text-emerald-300">{t.nav.dua}</Link></li>
              <li><Link href="/hadith" className="hover:text-emerald-700 dark:hover:text-emerald-300">{t.nav.hadith}</Link></li>
              <li><Link href="/dhikr" className="hover:text-emerald-700 dark:hover:text-emerald-300">{t.nav.dhikr}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-3 text-emerald-950 dark:text-emerald-100">
              {lang === "bn" ? "বাংলাদেশ নামাজের সময়" : "Bangladesh Prayer Times"}
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-emerald-100/70">
              <li><Link href="/bd/prayer-times/dhaka" className="hover:text-emerald-700 dark:hover:text-emerald-300">{lang === "bn" ? "ঢাকা" : "Dhaka"}</Link></li>
              <li><Link href="/bd/prayer-times/chittagong" className="hover:text-emerald-700 dark:hover:text-emerald-300">{lang === "bn" ? "চট্টগ্রাম" : "Chittagong"}</Link></li>
              <li><Link href="/bd/prayer-times/sylhet" className="hover:text-emerald-700 dark:hover:text-emerald-300">{lang === "bn" ? "সিলেট" : "Sylhet"}</Link></li>
              <li><Link href="/bd/prayer-times/rajshahi" className="hover:text-emerald-700 dark:hover:text-emerald-300">{lang === "bn" ? "রাজশাহী" : "Rajshahi"}</Link></li>
              <li><Link href="/bd/prayer-times/khulna" className="hover:text-emerald-700 dark:hover:text-emerald-300">{lang === "bn" ? "খুলনা" : "Khulna"}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-3 text-emerald-950 dark:text-emerald-100">
              {lang === "bn" ? "তথ্যের নির্ভরযোগ্যতা" : "Trust & Accuracy"}
            </h3>
            <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-900/10 dark:border-emerald-400/15 text-xs text-slate-600 dark:text-emerald-100/75 space-y-2">
              <div className="flex items-center gap-1.5 font-semibold text-emerald-800 dark:text-emerald-300">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>{lang === "bn" ? "শরয়ী সতর্কতা" : "Scholarly Verification"}</span>
              </div>
              <p>
                {lang === "bn"
                  ? "এই প্ল্যাটফর্মের কুরআন, হাদিস ও মাসআলা শিক্ষামূলক উদ্দেশ্যে প্রদান করা হয়েছে। ব্যক্তিগত ফতোয়ার জন্য নির্ভরযোগ্য আলেমের পরামর্শ নিন।"
                  : "Religious content is provided for educational purposes with verified references. Consult a qualified Islamic scholar for personal rulings."}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-emerald-900/10 dark:border-emerald-400/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-emerald-100/50">
          <p>© {new Date().getFullYear()} AmarDeen (আমার দ্বীন). {lang === "bn" ? "সর্বস্বত্ব সংরক্ষিত।" : "All rights reserved."}</p>
          <p>{lang === "bn" ? "বাংলাদেশের মুসলিমদের জন্য ভালোবাসায় নির্মিত" : "Built with care for Muslims in Bangladesh & worldwide"}</p>
        </div>
      </div>
    </footer>
  );
}
