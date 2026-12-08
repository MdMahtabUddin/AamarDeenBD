"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  ShieldAlert,
  Users,
  BookOpen,
  Megaphone,
  Flag,
  LayoutDashboard,
  Database,
  RefreshCw,
  CheckCircle2,
  Trash2,
  Eye,
  EyeOff,
  ArrowUpRight,
  Activity,
  Lock,
  Sparkles,
  Globe,
  MonitorSmartphone,
  Search,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";

interface AdminOverview {
  stats: {
    totalUsers: number;
    dailyActiveUsers: number;
    todayVisitors: number;
    todayPageViews: number;
    totalUniqueVisitors: number;
    totalSurahs: number;
    totalDuas: number;
    totalHadiths: number;
    totalArticles: number;
    totalNames: number;
    openReports: number;
    activeAnnouncements: number;
  };
  popularFeatures: { name: string; nameBn: string; pct: number }[];
  dailyTrend: { date_key: string; uniqueVisitors: number; pageViews: number }[];
  topPages: { path: string; views: number; uniqueVisitors: number }[];
  recentVisits: {
    id: number;
    visitor_id: string;
    ip: string;
    device: string;
    os: string;
    browser: string;
    location: string;
    path: string;
    date_key: string;
    visited_at: string;
  }[];
  announcements: {
    id: number;
    title_bn: string;
    title_en: string;
    body_bn: string;
    body_en: string;
    active: number;
    created_at: string;
  }[];
  reports: {
    id: number;
    context: string;
    details: string;
    status: string;
    created_at: string;
  }[];
  users: {
    id: number;
    email: string;
    name: string;
    role: "USER" | "ADMIN";
    provider: string;
    created_at: string;
  }[];
}

type AdminTab = "overview" | "visitors" | "announcements" | "reports" | "content" | "users";

export default function AdminPage() {
  const { user, lang } = useApp();
  const [data, setData] = useState<AdminOverview | null>(null);
  const [forbidden, setForbidden] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [tab, setTab] = useState<AdminTab>("overview");
  const [reportFilter, setReportFilter] = useState<"all" | "open" | "resolved">("all");
  const [visitorQuery, setVisitorQuery] = useState("");

  const [titleBn, setTitleBn] = useState("");
  const [titleEn, setTitleEn] = useState("");
  const [bodyBn, setBodyBn] = useState("");
  const [bodyEn, setBodyEn] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fetchOverview = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    try {
      const r = await fetch("/api/admin/overview", { cache: "no-store" });
      if (r.status === 401 || r.status === 403) {
        setForbidden(true);
        return;
      }
      const d = await r.json();
      setForbidden(false);
      setData(d);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/overview", { cache: "no-store" })
      .then(async (r) => {
        if (!active) return;
        if (r.status === 401 || r.status === 403) {
          setForbidden(true);
          return;
        }
        const d = await r.json();
        if (!active) return;
        setForbidden(false);
        setData(d);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user]);

  const addAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/announcements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title_bn: titleBn,
          title_en: titleEn,
          body_bn: bodyBn,
          body_en: bodyEn,
        }),
      });
      if (res.ok) {
        setTitleBn("");
        setTitleEn("");
        setBodyBn("");
        setBodyEn("");
        void fetchOverview(true);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const toggleAnnouncement = async (id: number, currentActive: number) => {
    await fetch("/api/admin/announcements", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, active: currentActive === 1 ? 0 : 1 }),
    });
    void fetchOverview(true);
  };

  const deleteAnnouncement = async (id: number) => {
    await fetch(`/api/admin/announcements?id=${id}`, { method: "DELETE" });
    void fetchOverview(true);
  };

  const updateReportStatus = async (id: number, status: "open" | "resolved") => {
    await fetch("/api/admin/reports", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    void fetchOverview(true);
  };

  const deleteReport = async (id: number) => {
    await fetch(`/api/admin/reports?id=${id}`, { method: "DELETE" });
    void fetchOverview(true);
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse py-4">
        <div className="h-14 rounded-2xl bg-emerald-900/5 dark:bg-emerald-400/5" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-3 h-72 rounded-3xl bg-emerald-900/5 dark:bg-emerald-400/5" />
          <div className="lg:col-span-9 h-96 rounded-3xl bg-emerald-900/5 dark:bg-emerald-400/5" />
        </div>
      </div>
    );
  }

  if (forbidden || !data) {
    return (
      <div className="max-w-md mx-auto my-12 rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-8 text-center shadow-sm space-y-4 animate-fade-up">
        <div className="w-14 h-14 rounded-2xl bg-red-500/10 text-red-600 dark:text-red-400 flex items-center justify-center mx-auto">
          <Lock className="w-7 h-7" />
        </div>
        <div className="space-y-1.5">
          <div className="text-xs font-bold uppercase tracking-widest text-red-600 dark:text-red-400">
            403 • Restricted
          </div>
          <h1 className="text-xl font-bold text-emerald-950 dark:text-emerald-50">
            {lang === "bn" ? "অ্যাডমিন অনুমোদন প্রয়োজন" : "Administrator Access Required"}
          </h1>
          <p className="text-sm text-slate-500 dark:text-emerald-100/65 leading-relaxed">
            {lang === "bn"
              ? "এই কনসোলটি কেবল অনুমোদিত অ্যাডমিনদের জন্য সংরক্ষিত। অ্যাডমিন অ্যাকাউন্ট দিয়ে লগইন করুন।"
              : "This console is protected by role-based access control. Sign in with an administrator account to continue."}
          </p>
        </div>
        <div className="pt-2 flex items-center justify-center gap-2">
          <Link
            href="/login"
            className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors"
          >
            {lang === "bn" ? "অ্যাডমিন লগইন" : "Sign In"}
          </Link>
          <Link
            href="/"
            className="px-5 py-2.5 rounded-xl border border-emerald-900/15 dark:border-emerald-400/20 text-sm font-medium"
          >
            {lang === "bn" ? "হোমপেজ" : "Go Home"}
          </Link>
        </div>
      </div>
    );
  }

  const navItems: { id: AdminTab; labelEn: string; labelBn: string; icon: typeof LayoutDashboard; badge?: number }[] = [
    { id: "overview", labelEn: "Overview", labelBn: "ওভারভিউ", icon: LayoutDashboard },
    {
      id: "visitors",
      labelEn: "Visitors & Traffic",
      labelBn: "ভিজিটর ও ট্র্যাফিক",
      icon: Globe,
      badge: data.stats.todayVisitors,
    },
    {
      id: "announcements",
      labelEn: "Announcements",
      labelBn: "ঘোষণাসমূহ",
      icon: Megaphone,
      badge: data.stats.activeAnnouncements,
    },
    {
      id: "reports",
      labelEn: "Reports & Review",
      labelBn: "রিপোর্ট ও যাচাই",
      icon: Flag,
      badge: data.stats.openReports,
    },
    { id: "content", labelEn: "Content Library", labelBn: "কনটেন্ট ভাণ্ডার", icon: Database },
    { id: "users", labelEn: "Users", labelBn: "ব্যবহারকারী", icon: Users, badge: data.stats.totalUsers },
  ];

  const filteredReports = data.reports.filter((r) =>
    reportFilter === "all" ? true : r.status === reportFilter
  );

  const contentCollections = [
    {
      titleEn: "Holy Quran",
      titleBn: "আল-কুরআন",
      count: `${data.stats.totalSurahs} Surahs`,
      href: "/quran",
      status: "Live + Auto-Play",
    },
    {
      titleEn: "Verified Duas",
      titleBn: "সহীহ দোয়া",
      count: `${data.stats.totalDuas} Duas`,
      href: "/dua",
      status: "Reference Verified",
    },
    {
      titleEn: "Authentic Hadith",
      titleBn: "সহীহ হাদিস",
      count: `${data.stats.totalHadiths} Hadiths`,
      href: "/hadith",
      status: "Graded",
    },
    {
      titleEn: "Islamic Knowledge Q&A",
      titleBn: "দ্বীনি মাসআলা",
      count: `${data.stats.totalArticles} Articles`,
      href: "/islamic-questions",
      status: "Madhhab Notes",
    },
    {
      titleEn: "Asma ul-Husna",
      titleBn: "আল্লাহর ৯৯ নাম",
      count: `${data.stats.totalNames} Names`,
      href: "/names-of-allah",
      status: "Complete",
    },
  ];

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Top SaaS Console Header */}
      <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 px-6 py-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-emerald-100/60">
            <span>AmarDeen</span>
            <span>/</span>
            <span className="text-emerald-700 dark:text-emerald-400 font-semibold">Admin Console</span>
            <span className="ml-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[11px] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Operational
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-emerald-950 dark:text-emerald-50">
            {lang === "bn" ? "অ্যাডমিন কন্ট্রোল প্যানেল" : "Platform Administration"}
          </h1>
        </div>

        <div className="flex items-center gap-2.5">
          {user && (
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/50 border border-emerald-900/10 text-xs">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span className="font-medium text-emerald-950 dark:text-emerald-100">{user.email}</span>
            </div>
          )}
          <button
            type="button"
            onClick={() => void fetchOverview(true)}
            disabled={refreshing}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-emerald-900/15 dark:border-emerald-400/20 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-xs font-semibold transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
            <span>{lang === "bn" ? "রিফ্রেশ" : "Refresh"}</span>
          </button>
        </div>
      </div>

      {/* Main Console Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Navigation Rail */}
        <aside className="lg:col-span-3 rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-2.5 shadow-xs flex lg:flex-col gap-1 overflow-x-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all ${
                  active
                    ? "bg-emerald-700 text-white shadow-xs"
                    : "text-slate-600 dark:text-emerald-100/75 hover:bg-emerald-50 dark:hover:bg-emerald-950/50"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{lang === "bn" ? item.labelBn : item.labelEn}</span>
                </span>
                {typeof item.badge === "number" && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-bold tabular-nums ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-emerald-900/5 dark:bg-emerald-400/10 text-emerald-800 dark:text-emerald-300"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </aside>

        {/* Right Main Content Workspace */}
        <div className="lg:col-span-9 space-y-6">
          {/* OVERVIEW TAB */}
          {tab === "overview" && (
            <div className="space-y-6">
              {/* KPI Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-5 space-y-2 shadow-2xs">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>{lang === "bn" ? "মোট ব্যবহারকারী" : "Total Users"}</span>
                    <Users className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div className="text-3xl font-bold tabular-nums tracking-tight">
                    {data.stats.totalUsers}
                  </div>
                  <div className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium">
                    {lang === "bn" ? "নিবন্ধিত অ্যাকাউন্ট" : "Registered accounts"}
                  </div>
                </div>

                <div className="rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-5 space-y-2 shadow-2xs">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>{lang === "bn" ? "আজকের ভিজিটর" : "Today's Visitors"}</span>
                    <Activity className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="text-3xl font-bold tabular-nums tracking-tight">
                    {data.stats.todayVisitors}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {lang === "bn"
                      ? `আজকের পেজ ভিউ: ${data.stats.todayPageViews}`
                      : `${data.stats.todayPageViews} page views today`}
                  </div>
                </div>

                <div className="rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-5 space-y-2 shadow-2xs">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>{lang === "bn" ? "খোলা রিপোর্ট" : "Open Reports"}</span>
                    <Flag className="w-4 h-4 text-amber-600" />
                  </div>
                  <div className="text-3xl font-bold tabular-nums tracking-tight">
                    {data.stats.openReports}
                  </div>
                  <div className="text-[11px] text-amber-700 dark:text-amber-400 font-medium">
                    {lang === "bn" ? "পর্যালোচনার অপেক্ষায়" : "Pending review"}
                  </div>
                </div>

                <div className="rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-5 space-y-2 shadow-2xs">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>{lang === "bn" ? "যাচাইকৃত আইটেম" : "Verified Items"}</span>
                    <BookOpen className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div className="text-3xl font-bold tabular-nums tracking-tight">
                    {data.stats.totalSurahs + data.stats.totalDuas + data.stats.totalHadiths}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {lang === "bn" ? "সূরা, দোয়া ও হাদিস" : "Surahs, Duas & Hadith"}
                  </div>
                </div>
              </div>

              {/* Feature Engagement & Quick Actions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-6 space-y-4 shadow-xs">
                  <div className="flex items-center justify-between">
                    <h2 className="font-bold text-base">
                      {lang === "bn" ? "জনপ্রিয় ফিচার ব্যবহার" : "Most-Used Features"}
                    </h2>
                    <Sparkles className="w-4 h-4 text-amber-500" />
                  </div>
                  <div className="space-y-3.5">
                    {data.popularFeatures.map((f) => (
                      <div key={f.name} className="space-y-1.5">
                        <div className="flex justify-between text-xs font-medium">
                          <span>{lang === "bn" ? f.nameBn : f.name}</span>
                          <span className="tabular-nums font-bold text-emerald-700 dark:text-emerald-400">
                            {f.pct}%
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-emerald-900/5 dark:bg-emerald-400/10 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-emerald-500"
                            style={{ width: `${f.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Reports Snapshot */}
                <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-6 space-y-4 shadow-xs">
                  <div className="flex items-center justify-between">
                    <h2 className="font-bold text-base">
                      {lang === "bn" ? "সাম্প্রতিক রিপোর্ট ও সাজেশন" : "Recent Reports"}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setTab("reports")}
                      className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                    >
                      {lang === "bn" ? "সব দেখুন" : "View All"}
                    </button>
                  </div>
                  {data.reports.length === 0 ? (
                    <div className="py-8 text-center text-xs text-slate-500">
                      {lang === "bn" ? "কোনো রিপোর্ট জমা পড়েনি।" : "No open reports right now."}
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {data.reports.slice(0, 3).map((r) => (
                        <div
                          key={r.id}
                          className="p-3 rounded-2xl border border-emerald-900/10 bg-emerald-50/30 dark:bg-emerald-950/30 text-xs flex items-start justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <div className="font-bold truncate">{r.context}</div>
                            <p className="text-slate-600 dark:text-emerald-100/70 truncate mt-0.5">
                              {r.details}
                            </p>
                          </div>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase shrink-0 ${
                              r.status === "resolved"
                                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                                : "bg-amber-500/15 text-amber-800 dark:text-amber-300"
                            }`}
                          >
                            {r.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* VISITORS & TRAFFIC TAB */}
          {tab === "visitors" && (
            <div className="space-y-6">
              {/* Visitor Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-5 space-y-1">
                  <div className="text-xs text-slate-500">
                    {lang === "bn" ? "আজকের ইউনিক ভিজিটর" : "Today's Unique Visitors"}
                  </div>
                  <div className="text-3xl font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                    {data.stats.todayVisitors}
                  </div>
                </div>
                <div className="rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-5 space-y-1">
                  <div className="text-xs text-slate-500">
                    {lang === "bn" ? "আজকের মোট পেজ ভিজিট" : "Today's Page Views"}
                  </div>
                  <div className="text-3xl font-bold tabular-nums">
                    {data.stats.todayPageViews}
                  </div>
                </div>
                <div className="rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-5 space-y-1">
                  <div className="text-xs text-slate-500">
                    {lang === "bn" ? "সর্বমোট ইউনিক ভিজিটর" : "All-Time Unique Visitors"}
                  </div>
                  <div className="text-3xl font-bold tabular-nums text-amber-600">
                    {data.stats.totalUniqueVisitors}
                  </div>
                </div>
              </div>

              {/* Daily Trend + Top Visited Pages */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-6 space-y-4 shadow-xs">
                  <h2 className="font-bold text-base">
                    {lang === "bn" ? "দৈনিক ভিজিটর হিসাব (প্রতিদিন)" : "Daily Visitor Count"}
                  </h2>
                  {data.dailyTrend.length === 0 ? (
                    <p className="text-xs text-slate-500">
                      {lang === "bn" ? "এখনো ভিজিটর ডেটা রেকর্ড হয়নি।" : "No daily data recorded yet."}
                    </p>
                  ) : (
                    <div className="space-y-2.5 max-h-64 overflow-y-auto">
                      {data.dailyTrend.map((d) => (
                        <div
                          key={d.date_key}
                          className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-emerald-50/40 dark:bg-emerald-950/30 border border-emerald-900/5"
                        >
                          <span className="font-semibold tabular-nums">{d.date_key}</span>
                          <div className="flex items-center gap-3 tabular-nums">
                            <span className="font-bold text-emerald-700 dark:text-emerald-300">
                              {d.uniqueVisitors} {lang === "bn" ? "জন" : "visitors"}
                            </span>
                            <span className="text-slate-500">
                              {d.pageViews} {lang === "bn" ? "ভিউ" : "views"}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-6 space-y-4 shadow-xs">
                  <h2 className="font-bold text-base">
                    {lang === "bn" ? "কোন পেজ কতবার ভিজিট হয়েছে" : "Most Visited Pages"}
                  </h2>
                  {data.topPages.length === 0 ? (
                    <p className="text-xs text-slate-500">
                      {lang === "bn" ? "এখনো পেজ ভিজিট ডেটা নেই।" : "No page visits recorded yet."}
                    </p>
                  ) : (
                    <div className="space-y-2.5 max-h-64 overflow-y-auto">
                      {data.topPages.map((p) => (
                        <div
                          key={p.path}
                          className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-emerald-50/40 dark:bg-emerald-950/30 border border-emerald-900/5"
                        >
                          <span className="font-mono font-semibold truncate mr-2">{p.path}</span>
                          <div className="flex items-center gap-3 tabular-nums shrink-0">
                            <span className="font-bold text-emerald-700 dark:text-emerald-300">
                              {p.views} {lang === "bn" ? "বার" : "views"}
                            </span>
                            <span className="text-slate-500">
                              ({p.uniqueVisitors} {lang === "bn" ? "জন" : "uniq"})
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Detailed IP / Device / Location / Page Visited Table */}
              <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-6 space-y-4 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="font-bold text-lg flex items-center gap-2">
                      <MonitorSmartphone className="w-5 h-5 text-emerald-600" />
                      <span>
                        {lang === "bn"
                          ? "সাম্প্রতিক ভিজিটর লগ (IP, ডিভাইস, লোকেশন ও পেজ)"
                          : "Recent Visitor Log (IP, Device, Location & Page)"}
                      </span>
                    </h2>
                  </div>
                  <div className="relative w-full sm:w-64">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={visitorQuery}
                      onChange={(e) => setVisitorQuery(e.target.value)}
                      placeholder={
                        lang === "bn" ? "IP, শহর, ডিভাইস বা পেজ খুঁজুন..." : "Filter IP, device, location, page..."
                      }
                      className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-emerald-900/15 bg-transparent text-xs"
                    />
                  </div>
                </div>

                {data.recentVisits.length === 0 ? (
                  <p className="text-sm text-slate-500 py-8 text-center">
                    {lang === "bn"
                      ? "এখনো কোনো ভিজিটর লগ নেই। যেকোনো পেজ ভিজিট করলে এখানে দেখা যাবে।"
                      : "No visitor logs yet. Visit public pages to see live tracking here."}
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[680px]">
                      <thead>
                        <tr className="border-b border-emerald-900/10 text-xs text-slate-500">
                          <th className="py-2.5 pr-3">IP Address</th>
                          <th className="py-2.5 px-3">Device</th>
                          <th className="py-2.5 px-3">Location</th>
                          <th className="py-2.5 px-3">Visited Page</th>
                          <th className="py-2.5 pl-3 text-right">Time (UTC)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.recentVisits
                          .filter((v) => {
                            const q = visitorQuery.trim().toLowerCase();
                            if (!q) return true;
                            return (
                              v.ip.toLowerCase().includes(q) ||
                              v.device.toLowerCase().includes(q) ||
                              v.location.toLowerCase().includes(q) ||
                              v.path.toLowerCase().includes(q)
                            );
                          })
                          .map((v) => (
                            <tr
                              key={v.id}
                              className="border-b border-emerald-900/5 dark:border-emerald-400/5 last:border-0 text-xs"
                            >
                              <td className="py-2.5 pr-3 font-mono font-semibold text-emerald-800 dark:text-emerald-300">
                                {v.ip}
                              </td>
                              <td className="py-2.5 px-3">{v.device}</td>
                              <td className="py-2.5 px-3 text-slate-600 dark:text-emerald-100/75">
                                {v.location}
                              </td>
                              <td className="py-2.5 px-3 font-mono text-amber-700 dark:text-amber-300">
                                {v.path}
                              </td>
                              <td className="py-2.5 pl-3 text-right text-slate-400 tabular-nums">
                                {v.visited_at}
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ANNOUNCEMENTS TAB */}
          {tab === "announcements" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-6 space-y-4 shadow-xs">
                <h2 className="font-bold text-base flex items-center gap-2">
                  <Megaphone className="w-4 h-4 text-emerald-600" />
                  <span>{lang === "bn" ? "নতুন ঘোষণা প্রকাশ করুন" : "New Announcement"}</span>
                </h2>
                <form onSubmit={addAnnouncement} className="space-y-3">
                  <input
                    required
                    value={titleBn}
                    onChange={(e) => setTitleBn(e.target.value)}
                    placeholder="শিরোনাম (বাংলা)"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-900/15 dark:border-emerald-400/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                  <input
                    required
                    value={titleEn}
                    onChange={(e) => setTitleEn(e.target.value)}
                    placeholder="Title (English)"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-900/15 dark:border-emerald-400/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                  <textarea
                    required
                    rows={2}
                    value={bodyBn}
                    onChange={(e) => setBodyBn(e.target.value)}
                    placeholder="বার্তা (বাংলা)"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-900/15 dark:border-emerald-400/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                  <textarea
                    required
                    rows={2}
                    value={bodyEn}
                    onChange={(e) => setBodyEn(e.target.value)}
                    placeholder="Message (English)"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-900/15 dark:border-emerald-400/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors disabled:opacity-50"
                  >
                    {submitting
                      ? lang === "bn"
                        ? "প্রকাশ হচ্ছে..."
                        : "Publishing..."
                      : lang === "bn"
                      ? "ঘোষণা প্রকাশ করুন"
                      : "Publish Announcement"}
                  </button>
                </form>
              </div>

              <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-6 space-y-4 shadow-xs">
                <h2 className="font-bold text-base">
                  {lang === "bn" ? `সকল ঘোষণা (${data.announcements.length})` : `All Announcements (${data.announcements.length})`}
                </h2>
                <div className="space-y-3">
                  {data.announcements.map((a) => (
                    <div
                      key={a.id}
                      className="p-4 rounded-2xl border border-emerald-900/10 dark:border-emerald-400/15 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-bold text-sm">
                            {lang === "bn" ? a.title_bn : a.title_en}
                          </div>
                          <p className="text-xs text-slate-600 dark:text-emerald-100/70 mt-1">
                            {lang === "bn" ? a.body_bn : a.body_en}
                          </p>
                        </div>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold shrink-0 ${
                            a.active === 1
                              ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                              : "bg-slate-500/15 text-slate-600 dark:text-slate-300"
                          }`}
                        >
                          {a.active === 1 ? "Active" : "Hidden"}
                        </span>
                      </div>
                      <div className="flex items-center justify-end gap-2 pt-2 border-t border-emerald-900/5 text-xs">
                        <button
                          type="button"
                          onClick={() => void toggleAnnouncement(a.id, a.active)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-emerald-900/15 hover:bg-emerald-50 dark:hover:bg-emerald-950/50"
                        >
                          {a.active === 1 ? (
                            <>
                              <EyeOff className="w-3.5 h-3.5" />
                              <span>Hide</span>
                            </>
                          ) : (
                            <>
                              <Eye className="w-3.5 h-3.5" />
                              <span>Show</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => void deleteAnnouncement(a.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-red-600 hover:bg-red-500/10"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* REPORTS & SUGGESTIONS TAB */}
          {tab === "reports" && (
            <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-6 space-y-5 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-bold text-lg">
                    {lang === "bn" ? "রিপোর্ট ও উচ্চারণ সাজেশন" : "Accuracy Reports & Pronunciation Suggestions"}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {lang === "bn"
                      ? "ব্যবহারকারীদের পাঠানো ভুল সংশোধন ও বাংলা উচ্চারণ প্রস্তাবনা পর্যালোচনা করুন"
                      : "Review user-submitted inaccuracy flags and Bangla pronunciation refinements"}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-xs">
                  {(["all", "open", "resolved"] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setReportFilter(f)}
                      className={`px-3 py-1.5 rounded-xl font-semibold capitalize ${
                        reportFilter === f
                          ? "bg-emerald-700 text-white"
                          : "bg-emerald-50 dark:bg-emerald-950/40"
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {filteredReports.length === 0 ? (
                <div className="py-12 text-center text-sm text-slate-500">
                  {lang === "bn" ? "এই ক্যাটাগরিতে কোনো রিপোর্ট নেই।" : "No reports in this view."}
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredReports.map((r) => (
                    <div
                      key={r.id}
                      className="p-4 rounded-2xl border border-emerald-900/10 dark:border-emerald-400/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                              r.status === "resolved"
                                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                                : "bg-amber-500/15 text-amber-800 dark:text-amber-300"
                            }`}
                          >
                            {r.status}
                          </span>
                          <span className="font-bold text-sm">{r.context}</span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-emerald-100/80">
                          {r.details}
                        </p>
                        <div className="text-[11px] text-slate-400">{r.created_at}</div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            void updateReportStatus(
                              r.id,
                              r.status === "resolved" ? "open" : "resolved"
                            )
                          }
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{r.status === "resolved" ? "Reopen" : "Mark Resolved"}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => void deleteReport(r.id)}
                          className="p-2 rounded-xl text-red-600 hover:bg-red-500/10"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* CONTENT LIBRARY TAB */}
          {tab === "content" && (
            <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-6 space-y-5 shadow-xs">
              <div>
                <h2 className="font-bold text-lg">
                  {lang === "bn" ? "যাচাইকৃত ইসলামিক কনটেন্ট ভাণ্ডার" : "Verified Content Directory"}
                </h2>
                <p className="text-xs text-slate-500">
                  {lang === "bn"
                    ? "প্ল্যাটফর্মের প্রতিটি ধর্মীয় কনটেন্ট সেকশন ও তথ্যসূত্র অবস্থা"
                    : "Overview of all curated datasets and service modules"}
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-emerald-900/10 text-xs text-slate-500">
                      <th className="py-2.5 pr-4">Collection</th>
                      <th className="py-2.5 px-4">Volume</th>
                      <th className="py-2.5 px-4">Integrity</th>
                      <th className="py-2.5 pl-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {contentCollections.map((c) => (
                      <tr
                        key={c.href}
                        className="border-b border-emerald-900/5 dark:border-emerald-400/5 last:border-0"
                      >
                        <td className="py-3.5 pr-4 font-semibold">
                          {lang === "bn" ? c.titleBn : c.titleEn}
                        </td>
                        <td className="py-3.5 px-4 tabular-nums text-slate-600 dark:text-emerald-100/75">
                          {c.count}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
                            {c.status}
                          </span>
                        </td>
                        <td className="py-3.5 pl-4 text-right">
                          <Link
                            href={c.href}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                          >
                            <span>Open</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* USERS TAB */}
          {tab === "users" && (
            <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-6 space-y-4 shadow-xs">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-lg">
                  {lang === "bn" ? `নিবন্ধিত ব্যবহারকারী (${data.users.length})` : `Registered Users (${data.users.length})`}
                </h2>
                <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                  <ShieldAlert className="w-3.5 h-3.5 text-emerald-600" />
                  Role-protected
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse min-w-[520px]">
                  <thead>
                    <tr className="border-b border-emerald-900/10 text-xs text-slate-500">
                      <th className="py-2.5 pr-4">Name</th>
                      <th className="py-2.5 px-4">Email</th>
                      <th className="py-2.5 px-4">Role</th>
                      <th className="py-2.5 px-4">Provider</th>
                      <th className="py-2.5 pl-4 text-right">Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.users.map((u) => (
                      <tr
                        key={u.id}
                        className="border-b border-emerald-900/5 dark:border-emerald-400/5 last:border-0"
                      >
                        <td className="py-3 pr-4 font-semibold">{u.name}</td>
                        <td className="py-3 px-4 text-slate-600 dark:text-emerald-100/75 text-xs">
                          {u.email}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                              u.role === "ADMIN"
                                ? "bg-amber-500/15 text-amber-800 dark:text-amber-300"
                                : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                            }`}
                          >
                            {u.role}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-xs capitalize text-slate-500">{u.provider}</td>
                        <td className="py-3 pl-4 text-right text-xs text-slate-400 tabular-nums">
                          {u.created_at.slice(0, 10)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
