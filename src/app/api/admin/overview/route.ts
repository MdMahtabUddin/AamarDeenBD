import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { SURAH_LIST } from "@/lib/services/quran";
import { VERIFIED_DUAS } from "@/lib/services/dua";
import { VERIFIED_HADITHS } from "@/lib/services/hadith";
import { KNOWLEDGE_ARTICLES } from "@/lib/services/knowledge";
import { ASMA_UL_HUSNA } from "@/lib/services/names";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Forbidden: Admin access required" }, { status: 403 });
  }

  const db = getDb();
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

  const announcements = db.prepare("SELECT * FROM announcements ORDER BY id DESC").all();
  const reports = db.prepare("SELECT * FROM content_reports ORDER BY id DESC LIMIT 50").all();
  const users = db
    .prepare("SELECT id, email, name, role, provider, created_at FROM users ORDER BY id DESC LIMIT 50")
    .all();

  return NextResponse.json({
    stats: {
      totalUsers,
      dailyActiveUsers: Math.max(activeSessions, 1),
      totalSurahs: SURAH_LIST.length,
      totalDuas: VERIFIED_DUAS.length,
      totalHadiths: VERIFIED_HADITHS.length,
      totalArticles: KNOWLEDGE_ARTICLES.length,
      totalNames: ASMA_UL_HUSNA.length,
      openReports,
      activeAnnouncements,
    },
    popularFeatures: [
      { name: "Prayer Times", nameBn: "নামাজের সময়সূচি", pct: 42 },
      { name: "Quran & Pronunciation", nameBn: "কুরআন ও উচ্চারণ যাচাই", pct: 28 },
      { name: "Dua & Dhikr", nameBn: "দোয়া ও যিকির", pct: 18 },
      { name: "Mosques & Zakat", nameBn: "মসজিদ ম্যাপ ও যাকাত", pct: 12 },
    ],
    announcements,
    reports,
    users,
  });
}
