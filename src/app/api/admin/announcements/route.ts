import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getDb } from "@/lib/db";

export async function POST(req: NextRequest) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { title_bn, title_en, body_bn, body_en } = await req.json();
  if (!title_bn || !title_en || !body_bn || !body_en) {
    return NextResponse.json({ error: "All fields are required" }, { status: 400 });
  }

  getDb()
    .prepare(
      "INSERT INTO announcements (title_bn, title_en, body_bn, body_en, active) VALUES (?, ?, ?, ?, 1)"
    )
    .run(title_bn, title_en, body_bn, body_en);

  return NextResponse.json({ ok: true });
}
