"use client";

import React, { useEffect, useState, useCallback } from "react";
import { ShieldAlert, Users, BookOpen, Megaphone, Flag } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";

interface AdminOverview {
  stats: {
    totalUsers: number;
    dailyActiveUsers: number;
    totalSurahs: number;
    totalDuas: number;
    totalHadiths: number;
    totalArticles: number;
  };
  popularFeatures: { name: string; usage: string }[];
  announcements: {
    id: number;
    title_bn: string;
    title_en: string;
    body_bn: string;
    body_en: string;
    created_at: string;
  }[];
  reports: {
    id: number;
    context: string;
    details: string;
    status: string;
    created_at: string;
  }[];
}

export default function AdminPage() {
  const { user, lang } = useApp();
  const [data, setData] = useState<AdminOverview | null>(null);
  const [forbidden, setForbidden] = useState(false);
  const [loading, setLoading] = useState(true);

  const [titleBn, setTitleBn] = useState("");
  const [titleEn, setTitleEn] = useState("");
  const [bodyBn, setBodyBn] = useState("");
  const [bodyEn, setBodyEn] = useState("");

  const fetchOverview = useCallback(async () => {
    try {
      const r = await fetch("/api/admin/overview");
      if (r.status === 401 || r.status === 403) {
        setForbidden(true);
        return;
      }
      const d = await r.json();
      setForbidden(false);
      setData(d);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchOverview();
  }, [user, fetchOverview]);

  const addAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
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
      void fetchOverview();
    }
  };

  if (loading) {
    return <div className="py-12 text-center text-sm">Loading admin dashboard...</div>;
  }

  if (forbidden || !data) {
    return (
      <div className="max-w-lg mx-auto py-12 text-center space-y-3">
        <ShieldAlert className="w-12 h-12 text-red-500 mx-auto" />
        <h1 className="text-xl font-bold">403 — Admin Access Required</h1>
        <p className="text-sm text-slate-500">
          Normal users cannot access the AmarDeen Admin Dashboard. Please sign in with an administrator account.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-up">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-emerald-950 dark:text-emerald-50">
          🛡️ AmarDeen Admin Dashboard
        </h1>
        <p className="text-sm text-slate-500">
          Role-protected management for Islamic content, announcements, and user reports
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10">
          <div className="text-xs text-slate-500 flex items-center gap-1.5 mb-1">
            <Users className="w-4 h-4 text-emerald-600" /> Total Users
          </div>
          <div className="text-2xl font-bold">{data.stats.totalUsers}</div>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10">
          <div className="text-xs text-slate-500 mb-1">Daily Active Users</div>
          <div className="text-2xl font-bold">{data.stats.dailyActiveUsers}</div>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10">
          <div className="text-xs text-slate-500 flex items-center gap-1.5 mb-1">
            <BookOpen className="w-4 h-4 text-amber-600" /> Verified Duas / Hadith
          </div>
          <div className="text-2xl font-bold">
            {data.stats.totalDuas} / {data.stats.totalHadiths}
          </div>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10">
          <div className="text-xs text-slate-500 mb-1">Knowledge Articles</div>
          <div className="text-2xl font-bold">{data.stats.totalArticles}</div>
        </div>
      </div>

      {/* Popular Features & New Announcement */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 p-6 space-y-4">
          <h2 className="font-bold text-lg flex items-center gap-2">
            <Megaphone className="w-5 h-5 text-emerald-600" />
            <span>Publish Announcement</span>
          </h2>
          <form onSubmit={addAnnouncement} className="space-y-3">
            <input
              required
              value={titleBn}
              onChange={(e) => setTitleBn(e.target.value)}
              placeholder="Title (Bangla)"
              className="w-full px-3.5 py-2 rounded-xl border border-emerald-900/15 bg-transparent text-sm"
            />
            <input
              required
              value={titleEn}
              onChange={(e) => setTitleEn(e.target.value)}
              placeholder="Title (English)"
              className="w-full px-3.5 py-2 rounded-xl border border-emerald-900/15 bg-transparent text-sm"
            />
            <textarea
              required
              rows={2}
              value={bodyBn}
              onChange={(e) => setBodyBn(e.target.value)}
              placeholder="Message (Bangla)"
              className="w-full px-3.5 py-2 rounded-xl border border-emerald-900/15 bg-transparent text-sm"
            />
            <textarea
              required
              rows={2}
              value={bodyEn}
              onChange={(e) => setBodyEn(e.target.value)}
              placeholder="Message (English)"
              className="w-full px-3.5 py-2 rounded-xl border border-emerald-900/15 bg-transparent text-sm"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-semibold"
            >
              Publish
            </button>
          </form>
        </div>

        <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 p-6 space-y-4">
          <h2 className="font-bold text-lg flex items-center gap-2">
            <Flag className="w-5 h-5 text-amber-600" />
            <span>Content Accuracy Reports ({data.reports.length})</span>
          </h2>
          {data.reports.length === 0 ? (
            <p className="text-sm text-slate-500">No reports submitted yet.</p>
          ) : (
            <div className="space-y-2.5 max-h-64 overflow-y-auto">
              {data.reports.map((r) => (
                <div key={r.id} className="p-3 rounded-xl bg-emerald-50/40 dark:bg-emerald-950/30 text-xs">
                  <div className="font-bold">{r.context}</div>
                  <p className="text-slate-600 dark:text-emerald-100/75 mt-0.5">{r.details}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Announcements List */}
      <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 p-6 space-y-3">
        <h2 className="font-bold text-lg">Active Announcements</h2>
        <div className="space-y-2">
          {data.announcements.map((a) => (
            <div key={a.id} className="p-3.5 rounded-xl border border-emerald-900/10 text-sm">
              <div className="font-bold">{lang === "bn" ? a.title_bn : a.title_en}</div>
              <p className="text-xs text-slate-600 dark:text-emerald-100/75 mt-1">
                {lang === "bn" ? a.body_bn : a.body_en}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
