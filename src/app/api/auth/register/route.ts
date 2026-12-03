import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { createSession, hashPassword, SESSION_COOKIE } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const { email, password, name } = (await req.json()) as {
      email?: string;
      password?: string;
      name?: string;
    };

    if (!email || !password || !name || password.length < 6) {
      return NextResponse.json(
        { error: "Name, valid email, and password (min 6 chars) are required" },
        { status: 400 }
      );
    }

    const db = getDb();
    const normalized = email.trim().toLowerCase();
    const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(normalized);
    if (existing) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 });
    }

    const result = db
      .prepare("INSERT INTO users (email, name, password_hash, role, provider) VALUES (?, ?, ?, 'USER', 'email')")
      .run(normalized, name.trim(), hashPassword(password));

    const userId = Number(result.lastInsertRowid);
    const token = createSession(userId);

    const response = NextResponse.json({
      user: { id: userId, email: normalized, name: name.trim(), role: "USER" },
    });
    response.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 14,
    });
    return response;
  } catch {
    return NextResponse.json({ error: "Registration failed" }, { status: 500 });
  }
}
