"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { DUA_CATEGORIES, VERIFIED_DUAS } from "@/lib/services/dua";
import { DuaCard } from "@/components/dua/DuaCard";
import { DuaItem } from "@/lib/types";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, HOME_CRUMB } from "@/lib/seo";

export default function DuaPage() {
  const { lang, t } = useApp();
  const [query, setQuery] = useState("");
  const [selectedSlug, setSelectedSlug] = useState<string>("all");
  const [hisnCategories, setHisnCategories] = useState<Array<{ id: number; title: string }>>([]);
  const [hisnCategory, setHisnCategory] = useState<number | null>(null);
  const [hisnDuas, setHisnDuas] = useState<DuaItem[]>([]);
  const [hisnLoading, setHisnLoading] = useState(false);

  useEffect(() => {
    fetch("/api/dua")
      .then((r) => r.json())
      .then((d) => setHisnCategories(d.categories || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (hisnCategory === null) return;
    let active = true;
    fetch(`/api/dua?category=${hisnCategory}`)
      .then((r) => r.json())
      .then((d) => active && setHisnDuas(d.duas || []))
      .catch(() => active && setHisnDuas([]))
      .finally(() => active && setHisnLoading(false));
    return () => {
      active = false;
    };
  }, [hisnCategory]);

  const q = query.trim().toLowerCase();
  const filtered = VERIFIED_DUAS.filter((d) => {
    const catMatch = selectedSlug === "all" || d.slug === selectedSlug;
    const textMatch =
      !q ||
      d.titleBn.toLowerCase().includes(q) ||
      d.titleEn.toLowerCase().includes(q) ||
      d.meaningBn.toLowerCase().includes(q) ||
      d.meaningEn.toLowerCase().includes(q) ||
      d.categoryBn.toLowerCase().includes(q) ||
      d.category.toLowerCase().includes(q);
    return catMatch && textMatch;
  });

  return (
    <div className="space-y-6 animate-fade-up">
      <JsonLd data={breadcrumbJsonLd([HOME_CRUMB, { name: "দোয়া (Duas)", path: "/dua" }])} />
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-emerald-950 dark:text-emerald-50">
          🤲 {t.nav.dua}
        </h1>
        <p className="text-sm text-slate-600 dark:text-emerald-100/70">
          {lang === "bn"
            ? "কুরআন ও সহীহ হাদিস থেকে সংকলিত দৈনন্দিন দোয়ার ভাণ্ডার"
            : "Verified daily supplications from the Quran and authentic Sunnah"}
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-4 h-4 text-emerald-700 dark:text-emerald-400 absolute left-4 top-3.5" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={lang === "bn" ? "দোয়া খুঁজুন (যেমন: ঘুম, সফর, ক্ষমা)..." : "Search Duas (e.g., sleep, travel, forgiveness)..."}
          className="w-full pl-11 pr-4 py-3 rounded-2xl border border-emerald-900/15 dark:border-emerald-400/20 bg-white dark:bg-[#0d1c16] text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
        />
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedSlug("all")}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
            selectedSlug === "all"
              ? "bg-emerald-700 text-white"
              : "bg-white dark:bg-[#0d1c16] border border-emerald-900/10"
          }`}
        >
          {lang === "bn" ? "সকল দোয়া" : "All Duas"}
        </button>
        {DUA_CATEGORIES.map((cat) => (
          <Link
            key={cat.slug}
            href={`/dua/${cat.slug}`}
            className="px-3 py-1.5 rounded-full text-xs font-medium bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 transition-colors"
          >
            {lang === "bn" ? cat.bn : cat.en}
          </Link>
        ))}
      </div>

      {/* Full Hisnul Muslim duas from open API (same design) */}
      {hisnCategories.length > 0 && (
        <div className="space-y-3">
          <h2 className="font-bold text-base text-emerald-950 dark:text-emerald-50">
            {lang === "bn" ? "হিসনুল মুসলিম — সব দোয়া" : "Hisnul Muslim — All Duas"}
          </h2>
          <div className="flex flex-wrap gap-2">
            {hisnCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => { setHisnLoading(true); setHisnCategory(cat.id); }}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  hisnCategory === cat.id
                    ? "bg-emerald-700 text-white"
                    : "bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-900/10 dark:border-emerald-400/15 text-emerald-800 dark:text-emerald-300"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
          {hisnLoading && (
            <p className="text-xs text-slate-500">{lang === "bn" ? "লোড হচ্ছে..." : "Loading..."}</p>
          )}
          {hisnCategory !== null && !hisnLoading && (
            <div className="grid grid-cols-1 gap-4">
              {hisnDuas.map((dua) => (
                <DuaCard key={dua.id} dua={dua} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Dua List */}
      <div className="grid grid-cols-1 gap-4">
        {filtered.map((dua) => (
          <DuaCard key={dua.id} dua={dua} />
        ))}
      </div>
    </div>
  );
}
