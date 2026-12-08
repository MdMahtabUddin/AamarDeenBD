import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { SURAH_LIST } from "@/lib/services/quran";
import { VERIFIED_DUAS } from "@/lib/services/dua";
import { VERIFIED_HADITHS } from "@/lib/services/hadith";
import { KNOWLEDGE_ARTICLES } from "@/lib/services/knowledge";
import { ASMA_UL_HUSNA } from "@/lib/services/names";

function getDhakaDateKey(): string {
  try {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Dhaka",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Forbidden: Admin access required" }, { status: 403 });
  }

  const db = getDb();
  const todayKey = getDhakaDateKey();

  const totalUsers = (db.prepare("SELECT COUNT(*) as c FROM users").get() as { c: number }).c;
  const activeSessions = (
    db.prepare("SELECT COUNT(DISTINCT user_id) as c FROM sessions").get() as { c: number }
  ).c;
  const openReports = (
    db.prepare("SELECT COUNT(*) as c FROM content_reports WHERE status = 'open'").get() as {
      c: number;
    }
  ).c;
  const activeAnnouncements = (
    db.prepare("SELECT COUNT(*) as c FROM announcements WHERE active = 1").get() as { c: number }
  ).c;

  // Visitor Analytics
  const todayStats = db
    .prepare(
      `SELECT COUNT(DISTINCT visitor_id) as uniqueVisitors, COUNT(*) as pageViews
       FROM visitor_logs WHERE date_key = ?`
    )
    .get(todayKey) as { uniqueVisitors: number; pageViews: number };

  const totalUniqueVisitors = (
    db.prepare("SELECT COUNT(DISTINCT visitor_id) as c FROM visitor_logs").get() as { c: number }
  ).c;

  const dailyTrend = db
    .prepare(
      `SELECT date_key, COUNT(DISTINCT visitor_id) as uniqueVisitors, COUNT(*) as pageViews
       FROM visitor_logs
       GROUP BY date_key
       ORDER BY date_key DESC
       LIMIT 14`
    )
    .all() as { date_key: string; uniqueVisitors: number; pageViews: number }[];

  const topPages = db
    .prepare(
      `SELECT path, COUNT(*) as views, COUNT(DISTINCT visitor_id) as uniqueVisitors
       FROM visitor_logs
       GROUP BY path
       ORDER BY views DESC
       LIMIT 12`
    )
    .all() as { path: string; views: number; uniqueVisitors: number }[];

  const recentVisits = db
    .prepare(
      `SELECT id, visitor_id, ip, device, os, browser, location, path, date_key, visited_at
       FROM visitor_logs
       ORDER BY id DESC
       LIMIT 80`
    )
    .all();

  const announcements = db.prepare("SELECT * FROM announcements ORDER BY id DESC").all();
  const reports = db.prepare("SELECT * FROM content_reports ORDER BY id DESC LIMIT 50").all();
  const users = db
    .prepare("SELECT id, email, name, role, provider, created_at FROM users ORDER BY id DESC LIMIT 50")
    .all();

  const totalTopViews = topPages.reduce((acc, p) => acc + p.views, 0);
  const popularFeatures =
    topPages.length > 0 && totalTopViews > 0
      ? topPages.slice(0, 5).map((p) => ({
          name: p.path,
          nameBn: p.path,
          pct: Math.max(1, Math.round((p.views / totalTopViews) * 100)),
        }))
      : [
          { name: "Prayer Times", nameBn: "নামাজের সময়সূচি", pct: 42 },
          { name: "Quran & Pronunciation", nameBn: "কুরআন ও উচ্চারণ যাচাই", pct: 28 },
          { name: "Dua & Dhikr", nameBn: "দোয়া ও যিকির", pct: 18 },
          { name: "Mosques & Zakat", nameBn: "মসজিদ ম্যাপ ও যাকাত", pct: 12 },
        ];

  return NextResponse.json({
    stats: {
      totalUsers,
      dailyActiveUsers: Math.max(activeSessions, todayStats.uniqueVisitors),
      todayVisitors: todayStats.uniqueVisitors,
      todayPageViews: todayStats.pageViews,
      totalUniqueVisitors,
      totalSurahs: SURAH_LIST.length,
      totalDuas: VERIFIED_DUAS.length,
      totalHadiths: VERIFIED_HADITHS.length,
      totalArticles: KNOWLEDGE_ARTICLES.length,
      totalNames: ASMA_UL_HUSNA.length,
      openReports,
      activeAnnouncements,
    },
    popularFeatures,
    dailyTrend,
    topPages,
    recentVisits,
    announcements,
    reports,
    users,
  });
}
