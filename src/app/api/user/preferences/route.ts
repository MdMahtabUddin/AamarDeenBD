import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { getDb } from "@/lib/db";

export async function PUT(req: NextRequest) {
  const { user, preferences } = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const incoming = await req.json();
  const merged = { ...(preferences ?? {}), ...incoming };
  getDb()
    .prepare("UPDATE users SET preferences_json = ? WHERE id = ?")
    .run(JSON.stringify(merged), user.id);

  return NextResponse.json({ preferences: merged });
}
