import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET() {
  try {
    const items = getDb()
      .prepare("SELECT id, title_bn, title_en, body_bn, body_en FROM announcements WHERE active = 1 ORDER BY id DESC LIMIT 3")
      .all();
    return NextResponse.json({ announcements: items });
  } catch {
    return NextResponse.json({ announcements: [] });
  }
}
