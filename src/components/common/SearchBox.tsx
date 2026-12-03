"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";

export function SearchBox({ initialQuery = "" }: { initialQuery?: string }) {
  const { t } = useApp();
  const [query, setQuery] = useState(initialQuery);
  const router = useRouter();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <form onSubmit={onSubmit} className="relative flex items-center w-full">
      <Search className="w-4 h-4 text-emerald-700 dark:text-emerald-400 absolute left-4" />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t.common.searchPlaceholder}
        className="w-full pl-11 pr-28 py-3 rounded-2xl border border-emerald-900/15 dark:border-emerald-400/20 bg-white dark:bg-[#0d1c16] text-sm shadow-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
      />
      <button
        type="submit"
        className="absolute right-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors"
      >
        {t.nav.search}
      </button>
    </form>
  );
}
