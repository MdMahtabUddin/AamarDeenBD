"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Clock,
  BookOpen,
  HeartHandshake,
  LayoutGrid,
  X,
  Compass,
  Calculator,
  MoonStar,
  Sparkles,
  Calendar,
  MapPin,
  BookMarked,
  CheckSquare,
  Search,
  User,
  ShieldCheck,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";

export function MobileBottomNav() {
  const { t, user } = useApp();
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);

  const items = [
    { href: "/", label: t.nav.home, icon: Home },
    { href: "/prayer-times", label: t.nav.prayer, icon: Clock },
    { href: "/quran", label: t.nav.quran, icon: BookOpen },
    { href: "/dua", label: t.nav.dua, icon: HeartHandshake },
  ];

  const moreLinks = [
    { href: "/hadith", label: t.nav.hadith, icon: BookMarked },
    { href: "/dhikr", label: t.nav.dhikr, icon: Sparkles },
    { href: "/amal", label: t.nav.amal, icon: CheckSquare },
    { href: "/names-of-allah", label: t.nav.namesOfAllah, icon: Sparkles },
    { href: "/qibla", label: t.nav.qibla, icon: Compass },
    { href: "/zakat-calculator", label: t.nav.zakat, icon: Calculator },
    { href: "/ramadan", label: t.nav.ramadan, icon: MoonStar },
    { href: "/islamic-questions", label: t.nav.knowledge, icon: BookOpen },
    { href: "/ask-ai", label: t.nav.askAi, icon: Sparkles },
    { href: "/mosques", label: t.nav.mosques, icon: MapPin },
    { href: "/islamic-calendar", label: t.nav.calendar, icon: Calendar },
    { href: "/search", label: t.nav.search, icon: Search },
    { href: user ? "/profile" : "/login", label: t.nav.profile, icon: User },
  ];

  return (
    <>
      {moreOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs xl:hidden flex items-end"
          onClick={() => setMoreOpen(false)}
        >
          <div
            className="w-full rounded-t-3xl bg-white dark:bg-[#0d1c16] border-t border-emerald-900/10 dark:border-emerald-400/15 p-5 pb-8 max-h-[80vh] overflow-y-auto animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="font-bold text-base text-emerald-950 dark:text-emerald-50">
                {t.nav.more}
              </span>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                className="p-2 rounded-full hover:bg-emerald-50 dark:hover:bg-emerald-950"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {moreLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMoreOpen(false)}
                    className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-2xl border border-emerald-900/10 dark:border-emerald-400/10 bg-emerald-50/40 dark:bg-emerald-950/30 hover:bg-emerald-100/60 dark:hover:bg-emerald-900/40 text-center"
                  >
                    <Icon className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
                    <span className="text-xs font-medium leading-tight">{item.label}</span>
                  </Link>
                );
              })}
              {user?.role === "ADMIN" && (
                <Link
                  href="/admin"
                  onClick={() => setMoreOpen(false)}
                  className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-300 text-center"
                >
                  <ShieldCheck className="w-5 h-5" />
                  <span className="text-xs font-medium">{t.nav.admin}</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      <nav className="xl:hidden fixed bottom-0 inset-x-0 z-40 border-t border-emerald-900/10 dark:border-emerald-400/15 bg-white/95 dark:bg-[#07110d]/95 backdrop-blur-md">
        <div className="grid grid-cols-5 h-16 max-w-lg mx-auto">
          {items.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
                  active
                    ? "text-emerald-700 dark:text-emerald-400 font-semibold"
                    : "text-slate-500 dark:text-emerald-100/60"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="truncate max-w-[64px]">{item.label}</span>
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => setMoreOpen(true)}
            className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-slate-500 dark:text-emerald-100/60"
          >
            <LayoutGrid className="w-5 h-5" />
            <span>{t.nav.more}</span>
          </button>
        </div>
      </nav>
    </>
  );
}
