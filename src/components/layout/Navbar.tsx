"use client";

import React, { useEffect, useState } from "react";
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
  MoonStar,
  ListChecks,
  Star,
  MapPin,
  CalendarDays,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";

export function Navbar() {
  const { lang, setLang, t, theme, toggleTheme, user, bookmarks } = useApp();
  const pathname = usePathname();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  const moreLinks = [
    { href: "/amal", label: t.nav.amal, icon: ListChecks },
    { href: "/names-of-allah", label: t.nav.namesOfAllah, icon: Star },
    { href: "/ask-ai", label: t.nav.askAi, icon: Sparkles },
    { href: "/mosques", label: t.nav.mosques, icon: MapPin },
    { href: "/islamic-calendar", label: t.nav.calendar, icon: CalendarDays },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const bookmarkCount =
    bookmarks.quran.length + bookmarks.dua.length + bookmarks.hadith.length;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  const iconButtonClass =
    "relative flex h-10 w-10 items-center justify-center rounded-full border border-emerald-900/10 bg-white/60 text-slate-700 shadow-xs backdrop-blur transition-all duration-200 hover:-translate-y-px hover:border-emerald-600/30 hover:bg-emerald-50 hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/50 dark:border-emerald-400/15 dark:bg-white/5 dark:text-emerald-100 dark:hover:bg-emerald-950/60 dark:hover:text-emerald-300";

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 ${
        scrolled
          ? "border-emerald-900/10 bg-white/90 shadow-[0_12px_40px_-16px_rgba(6,78,59,0.35)] dark:border-emerald-400/15 dark:bg-[#07110d]/90"
          : "border-transparent bg-white/70 dark:bg-[#07110d]/70"
      }`}
    >
      {/* Signature gradient hairline */}
      <div className="h-[3px] bg-gradient-to-r from-emerald-800 via-emerald-500 to-amber-400" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={`flex items-center justify-between gap-3 transition-all duration-300 ${
            scrolled ? "h-14" : "h-[4.25rem]"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-3 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/50"
          >
            <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 via-emerald-700 to-emerald-950 text-amber-300 shadow-lg shadow-emerald-700/30 ring-1 ring-amber-300/50 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
              <MoonStar className="h-5 w-5" strokeWidth={2.2} />
              <span className="absolute inset-0 rounded-2xl bg-gradient-to-t from-transparent to-white/20" />
            </span>
            <span className="leading-tight">
              <span className="block bg-gradient-to-r from-emerald-950 to-emerald-700 bg-clip-text text-lg font-extrabold tracking-tight text-transparent dark:from-emerald-50 dark:to-emerald-300">
                {t.brand}
              </span>
              <span className="block text-[11px] font-semibold tracking-wide text-emerald-700 dark:text-emerald-400">
                {t.brandBn}
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-0.5 rounded-full border border-emerald-900/10 bg-emerald-950/[0.04] p-1 shadow-inner xl:flex dark:border-emerald-400/15 dark:bg-white/5"
          >
            {primaryLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/50 ${
                    active
                      ? "bg-gradient-to-r from-emerald-700 to-emerald-600 text-white shadow-md shadow-emerald-700/30"
                      : "text-slate-700 hover:bg-white hover:text-emerald-800 hover:shadow-xs dark:text-emerald-100/80 dark:hover:bg-white/10 dark:hover:text-emerald-200"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <div className="group relative">
              <button
                type="button"
                className={`flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/50 ${
                  moreLinks.some((l) => isActive(l.href))
                    ? "bg-gradient-to-r from-emerald-700 to-emerald-600 text-white shadow-md shadow-emerald-700/30"
                    : "text-slate-700 hover:bg-white hover:text-emerald-800 hover:shadow-xs dark:text-emerald-100/80 dark:hover:bg-white/10 dark:hover:text-emerald-200"
                }`}
              >
                {t.nav.more}
                <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" />
              </button>
              <div className="invisible absolute right-0 top-full w-60 translate-y-1 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <div className="space-y-0.5 rounded-2xl border border-emerald-900/10 bg-white/95 p-1.5 shadow-2xl shadow-emerald-950/20 backdrop-blur-xl dark:border-emerald-400/15 dark:bg-[#0d1c16]/95">
                  {moreLinks.map((link) => {
                    const Icon = link.icon;
                    const active = isActive(link.href);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/50 ${
                          active
                            ? "bg-emerald-700 font-semibold text-white"
                            : "text-slate-700 hover:bg-emerald-50 hover:text-emerald-900 dark:text-emerald-100/85 dark:hover:bg-emerald-950/60 dark:hover:text-emerald-200"
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 ${active ? "text-amber-300" : "text-emerald-700 dark:text-emerald-400"}`}
                        />
                        {link.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label={t.nav.search}
              aria-expanded={searchOpen}
              className={iconButtonClass}
            >
              <Search className="h-[18px] w-[18px]" />
            </button>

            <button
              type="button"
              onClick={() => setLang(lang === "bn" ? "en" : "bn")}
              className="flex h-10 items-center gap-1.5 rounded-full border border-emerald-900/10 bg-white/60 px-3 text-xs font-semibold text-emerald-900 shadow-xs backdrop-blur transition-all duration-200 hover:-translate-y-px hover:border-emerald-600/30 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/50 sm:text-sm dark:border-emerald-400/15 dark:bg-white/5 dark:text-emerald-100 dark:hover:bg-emerald-950/60"
              title="Switch Language / ভাষা পরিবর্তন করুন"
            >
              <Globe className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
              <span className="hidden sm:inline">
                {lang === "bn" ? "বাংলা" : "English"}
              </span>
              <span className="sm:hidden">{lang === "bn" ? "বাং" : "EN"}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className={`${iconButtonClass} dark:text-amber-300`}
            >
              {theme === "dark" ? (
                <Sun className="h-[18px] w-[18px]" />
              ) : (
                <Moon className="h-[18px] w-[18px]" />
              )}
            </button>

            <Link
              href="/profile"
              aria-label="Bookmarks"
              className={`${iconButtonClass} text-amber-600 dark:text-amber-400`}
              title={lang === "bn" ? "সংরক্ষিত বুকমার্ক" : "Saved Bookmarks"}
            >
              <Bookmark className="h-[18px] w-[18px]" />
              {bookmarkCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-amber-600 px-1 text-[10px] font-bold text-white shadow-md ring-2 ring-white dark:ring-[#07110d]">
                  {bookmarkCount}
                </span>
              )}
            </Link>

            {user?.role === "ADMIN" && (
              <Link
                href="/admin"
                className="hidden h-10 items-center gap-1 rounded-full bg-amber-500/15 px-3 text-xs font-semibold text-amber-800 transition-colors hover:bg-amber-500/25 sm:flex dark:text-amber-300"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                {t.nav.admin}
              </Link>
            )}

            <Link
              href={user ? "/profile" : "/login"}
              className="flex h-10 items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-700 to-emerald-600 px-4 text-xs font-semibold text-white shadow-lg shadow-emerald-700/30 transition-all duration-200 hover:-translate-y-px hover:shadow-xl hover:shadow-emerald-700/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/60 sm:text-sm"
            >
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">
                {user ? user.name.split(" ")[0] : t.nav.login}
              </span>
            </Link>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <form onSubmit={handleSearchSubmit} className="animate-fade-up pb-4 pt-1">
            <div className="relative flex items-center">
              <Search className="absolute left-4 h-4 w-4 text-emerald-700 dark:text-emerald-400" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.common.searchPlaceholder}
                className="w-full rounded-full border border-emerald-900/15 bg-white/80 py-3 pl-11 pr-28 text-sm shadow-inner backdrop-blur transition-shadow placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/60 dark:border-emerald-400/20 dark:bg-emerald-950/40"
              />
              <button
                type="submit"
                className="absolute right-1.5 rounded-full bg-gradient-to-r from-emerald-700 to-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-emerald-700/30 transition-all hover:shadow-lg"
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
