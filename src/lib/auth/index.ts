import crypto from "node:crypto";
import { cookies } from "next/headers";
import { getDb } from "@/lib/db";
import { UserSession } from "@/lib/types";

export const SESSION_COOKIE = "amardeen_session";

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, key] = stored.split(":");
  if (!salt || !key) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(key, "hex");
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

export function createSession(userId: number): string {
  const db = getDb();
  const token = crypto.randomBytes(32).toString("hex");
  const expires = new Date(Date.now() + 1000 * 60 * 60 * 24 * 14).toISOString();
  db.prepare("INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)").run(
    token,
    userId,
    expires
  );
  return token;
}

export async function getSessionUser(): Promise<{
  user: UserSession | null;
  preferences: Record<string, unknown> | null;
}> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE)?.value;
    if (!token) return { user: null, preferences: null };

    const db = getDb();
    const row = db
      .prepare(
        `SELECT u.id, u.email, u.name, u.role, u.preferences_json, s.expires_at
         FROM sessions s
         JOIN users u ON u.id = s.user_id
         WHERE s.token = ?`
      )
      .get(token) as
      | {
          id: number;
          email: string;
          name: string;
          role: "USER" | "ADMIN";
          preferences_json: string;
          expires_at: string;
        }
      | undefined;

    if (!row) return { user: null, preferences: null };
    if (new Date(row.expires_at).getTime() < Date.now()) {
      db.prepare("DELETE FROM sessions WHERE token = ?").run(token);
      return { user: null, preferences: null };
    }

    let preferences: Record<string, unknown> = {};
    try {
      preferences = JSON.parse(row.preferences_json || "{}");
    } catch {}

    return {
      user: {
        id: row.id,
        email: row.email,
        name: row.name,
        role: row.role,
      },
      preferences,
    };
  } catch {
    return { user: null, preferences: null };
  }
}

export async function requireAdmin(): Promise<UserSession | null> {
  const { user } = await getSessionUser();
  if (!user || user.role !== "ADMIN") return null;
  return user;
}
