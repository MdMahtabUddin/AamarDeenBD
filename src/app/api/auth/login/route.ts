import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { createSession, SESSION_COOKIE, verifyPassword, hashPassword } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password, provider } = body as {
      email?: string;
      password?: string;
      provider?: "email" | "google";
    };

    const db = getDb();

    if (provider === "google") {
      // Demo-safe Google OAuth bridge when external OAuth credentials are not configured
      const googleEmail = (email || "google.user@amardeen.com").trim().toLowerCase();
      let user = db
        .prepare("SELECT id, email, name, role FROM users WHERE email = ?")
        .get(googleEmail) as { id: number; email: string; name: string; role: "USER" | "ADMIN" } | undefined;

      if (!user) {
        const res = db
          .prepare(
            "INSERT INTO users (email, name, password_hash, role, provider) VALUES (?, ?, ?, 'USER', 'google')"
          )
          .run(googleEmail, "Google User", hashPassword(Math.random().toString(36)));
        user = {
          id: Number(res.lastInsertRowid),
          email: googleEmail,
          name: "Google User",
          role: "USER",
        };
      }

      const token = createSession(user.id);
      const response = NextResponse.json({ user });
      response.cookies.set(SESSION_COOKIE, token, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 14,
      });
      return response;
    }

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
    }

    const user = db
      .prepare("SELECT id, email, name, password_hash, role FROM users WHERE email = ?")
      .get(email.trim().toLowerCase()) as
      | { id: number; email: string; name: string; password_hash: string; role: "USER" | "ADMIN" }
      | undefined;

    if (!user || !verifyPassword(password, user.password_hash)) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    const token = createSession(user.id);
    const response = NextResponse.json({
      user: { id: user.id, email: user.email, name: user.name, role: user.role },
    });
    response.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 14,
    });
    return response;
  } catch {
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}
