import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";

export async function GET() {
  const { user, preferences } = await getSessionUser();
  return NextResponse.json({ user, preferences });
}
