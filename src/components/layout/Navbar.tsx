"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  Sun,
  Moon,
  User,
  Globe,
  ShieldCheck,
  Sparkles,
  ChevronDown,
  Bookmark,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";

export function Navbar() {
  const { lang, setLang, t, theme, toggleTheme, user, bookmarks } = useApp();
  const pathname = usePathname();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  const primaryLinks = [
    { href: "/", label: t.nav.home },
    { href: "/prayer-times", label: t.nav.prayer },
    { href: "/quran", label: t.nav.quran },
    { href: "/dua", label: t.nav.dua },
    { href: "/hadith", label: t.nav.hadith },
    { href: "/dhikr", label: t.nav.dhikr },
    { href: "/qibla", label: t.nav.qibla },
    { href: "/zakat-calculator", label: t.nav.zakat },
    { href: "/ramadan", label: t.nav.ramadan },
    { href: "/islamic-questions", label: t.nav.knowledge },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-900/10 dark:border-emerald-400/10 bg-white/85 dark:bg-[#07110d]/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-3">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-700 to-emerald-900 dark:from-emerald-500 dark:to-emerald-700 flex items-center justify-center text-lg shadow-sm group-hover:scale-105 transition-transform">
              🌙
            </span>
            <div className="leading-tight">
              <div className="font-bold text-base tracking-tight text-emerald-950 dark:text-emerald-50">
                {t.brand}
              </div>
              <div className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                {t.brandBn}
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1 overflow-x-auto">
            {primaryLinks.map((link) => {
              const active =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-2.5 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    active
                      ? "bg-emerald-700 text-white dark:bg-emerald-600"
                      : "text-slate-700 dark:text-emerald-100/80 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 hover:text-emerald-800 dark:hover:text-emerald-300"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="relative group">
              <button
                type="button"
                className="px-2.5 py-1.5 rounded-lg text-sm font-medium text-slate-700 dark:text-emerald-100/80 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 flex items-center gap-1"
              >
                {t.nav.more}
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              <div className="absolute right-0 top-full pt-1.5 hidden group-hover:block w-52">
                <div className="rounded-xl border border-emerald-900/10 dark:border-emerald-400/15 bg-white dark:bg-[#0d1c16] shadow-xl p-1.5 space-y-0.5">
                  <Link
                    href="/amal"
                    className="block px-3 py-2 rounded-lg text-sm hover:bg-emerald-50 dark:hover:bg-emerald-950/60"
                  >
                    {t.nav.amal}
                  </Link>
                  <Link
                    href="/names-of-allah"
                    className="block px-3 py-2 rounded-lg text-sm hover:bg-emerald-50 dark:hover:bg-emerald-950/60"
                  >
                    {t.nav.namesOfAllah}
                  </Link>
                  <Link
                    href="/ask-ai"
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-emerald-50 dark:hover:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-medium"
                  >
                    <Sparkles className="w-4 h-4" />
                    {t.nav.askAi}
                  </Link>
                  <Link
                    href="/mosques"
                    className="block px-3 py-2 rounded-lg text-sm hover:bg-emerald-50 dark:hover:bg-emerald-950/60"
                  >
                    {t.nav.mosques}
                  </Link>
                  <Link
                    href="/islamic-calendar"
                    className="block px-3 py-2 rounded-lg text-sm hover:bg-emerald-50 dark:hover:bg-emerald-950/60"
                  >
                    {t.nav.calendar}
                  </Link>
                </div>
              </div>
            </div>
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Search Toggle */}
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label={t.nav.search}
              className="p-2 rounded-xl border border-emerald-900/10 dark:border-emerald-400/15 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 text-slate-700 dark:text-emerald-100 transition-colors"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Language Selector */}
            <button
              type="button"
              onClick={() => setLang(lang === "bn" ? "en" : "bn")}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-emerald-900/10 dark:border-emerald-400/15 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 text-xs sm:text-sm font-medium text-emerald-900 dark:text-emerald-100 transition-colors"
              title="Switch Language / ভাষা পরিবর্তন করুন"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
              <span>{lang === "bn" ? "বাংলা" : "English"}</span>
            </button>

            {/* Dark Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-xl border border-emerald-900/10 dark:border-emerald-400/15 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 text-slate-700 dark:text-amber-300 transition-colors"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Bookmarks Quick Link */}
            <Link
              href="/profile"
              aria-label="Bookmarks"
              className="relative p-2 rounded-xl border border-emerald-900/10 dark:border-emerald-400/15 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 text-amber-600 dark:text-amber-400 transition-colors"
              title={lang === "bn" ? "সংরক্ষিত বুকমার্ক" : "Saved Bookmarks"}
            >
              <Bookmark className="w-4 h-4" />
              {bookmarks.quran.length + bookmarks.dua.length + bookmarks.hadith.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-700 text-white text-[10px] font-bold flex items-center justify-center">
                  {bookmarks.quran.length + bookmarks.dua.length + bookmarks.hadith.length}
                </span>
              )}
            </Link>

            {/* Admin Quick Link */}
            {user?.role === "ADMIN" && (
              <Link
                href="/admin"
                className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-500/15 text-amber-800 dark:text-amber-300 text-xs font-semibold"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                {t.nav.admin}
              </Link>
            )}

            {/* Profile / Login */}
            <Link
              href={user ? "/profile" : "/login"}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-medium transition-colors shadow-sm"
            >
              <User className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {user ? user.name.split(" ")[0] : t.nav.login}
              </span>
            </Link>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <form onSubmit={handleSearchSubmit} className="pb-3 pt-1 animate-fade-up">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-emerald-700 dark:text-emerald-400 absolute left-3.5" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.common.searchPlaceholder}
                className="w-full pl-10 pr-24 py-2.5 rounded-xl border border-emerald-900/15 dark:border-emerald-400/20 bg-emerald-50/50 dark:bg-emerald-950/40 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
              <button
                type="submit"
                className="absolute right-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800"
              >
                {t.nav.search}
              </button>
            </div>
          </form>
        )}
      </div>
    </header>
  );
}
