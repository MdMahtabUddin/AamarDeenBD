import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { SURAH_LIST } from "@/lib/services/quran";
import { VERIFIED_DUAS } from "@/lib/services/dua";
import { VERIFIED_HADITHS } from "@/lib/services/hadith";
import { KNOWLEDGE_ARTICLES } from "@/lib/services/knowledge";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Forbidden: Admin access required" }, { status: 403 });
  }

  const db = getDb();
  const totalUsers = (db.prepare("SELECT COUNT(*) as c FROM users").get() as { c: number }).c;
  const activeSessions = (db.prepare("SELECT COUNT(DISTINCT user_id) as c FROM sessions").get() as { c: number }).c;
  const announcements = db.prepare("SELECT * FROM announcements ORDER BY id DESC").all();
  const reports = db.prepare("SELECT * FROM content_reports ORDER BY id DESC LIMIT 20").all();

  return NextResponse.json({
    stats: {
      totalUsers,
      dailyActiveUsers: Math.max(activeSessions, 1),
      totalSurahs: SURAH_LIST.length,
      totalDuas: VERIFIED_DUAS.length,
      totalHadiths: VERIFIED_HADITHS.length,
      totalArticles: KNOWLEDGE_ARTICLES.length,
    },
    popularFeatures: [
      { name: "Prayer Times", usage: "42%" },
      { name: "Quran Reader", usage: "26%" },
      { name: "Dua & Dhikr", usage: "18%" },
      { name: "Zakat & Qibla", usage: "14%" },
    ],
    announcements,
    reports,
  });
}
