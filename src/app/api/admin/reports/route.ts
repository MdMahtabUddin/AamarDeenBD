import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getDb } from "@/lib/db";

export async function PATCH(req: NextRequest) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id, status } = (await req.json()) as { id?: number; status?: string };
  if (typeof id !== "number" || (status !== "open" && status !== "resolved")) {
    return NextResponse.json({ error: "Valid id and status required" }, { status: 400 });
  }

  getDb().prepare("UPDATE content_reports SET status = ? WHERE id = ?").run(status, id);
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

  getDb().prepare("DELETE FROM content_reports WHERE id = ?").run(id);
  return NextResponse.json({ ok: true });
}
