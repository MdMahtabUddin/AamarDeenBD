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

export async function PATCH(req: NextRequest) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id, active } = (await req.json()) as { id?: number; active?: number };
  if (typeof id !== "number" || (active !== 0 && active !== 1)) {
    return NextResponse.json({ error: "Valid id and active status required" }, { status: 400 });
  }

  getDb().prepare("UPDATE announcements SET active = ? WHERE id = ?").run(active, id);
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: NextRequest) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const id = Number(req.nextUrl.searchParams.get("id"));
  if (!id) {
    return NextResponse.json({ error: "Valid id required" }, { status: 400 });
  }

  getDb().prepare("DELETE FROM announcements WHERE id = ?").run(id);
  return NextResponse.json({ ok: true });
}
