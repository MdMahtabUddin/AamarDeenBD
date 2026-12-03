import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const { context, details } = (await req.json()) as { context?: string; details?: string };
    if (!details || !details.trim()) {
      return NextResponse.json({ error: "Details are required" }, { status: 400 });
    }
    getDb()
      .prepare("INSERT INTO content_reports (context, details) VALUES (?, ?)")
      .run(context || "General", details.trim());
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to submit report" }, { status: 500 });
  }
}
