import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { getDb } from "@/lib/db";

export async function GET() {
  const { user } = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const db = getDb();
  const dhikr = db
    .prepare("SELECT date_key, dhikr_id, count FROM dhikr_logs WHERE user_id = ? ORDER BY date_key DESC LIMIT 60")
    .all(user.id);
  const amal = db
    .prepare("SELECT date_key, completed_json FROM amal_logs WHERE user_id = ? ORDER BY date_key DESC LIMIT 30")
    .all(user.id);

  return NextResponse.json({ dhikr, amal });
}

export async function POST(req: NextRequest) {
  const { user } = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const db = getDb();
  const today = new Date().toISOString().slice(0, 10);

  if (body.type === "dhikr" && body.dhikrId && typeof body.count === "number") {
    db.prepare(
      `INSERT INTO dhikr_logs (user_id, date_key, dhikr_id, count, updated_at)
       VALUES (?, ?, ?, ?, datetime('now'))
       ON CONFLICT(user_id, date_key, dhikr_id) DO UPDATE SET count = excluded.count, updated_at = datetime('now')`
    ).run(user.id, body.dateKey || today, body.dhikrId, body.count);
  }

  if (body.type === "amal" && Array.isArray(body.completed)) {
    db.prepare(
      `INSERT INTO amal_logs (user_id, date_key, completed_json, updated_at)
       VALUES (?, ?, ?, datetime('now'))
       ON CONFLICT(user_id, date_key) DO UPDATE SET completed_json = excluded.completed_json, updated_at = datetime('now')`
    ).run(user.id, body.dateKey || today, JSON.stringify(body.completed));
  }

  return NextResponse.json({ ok: true });
}
