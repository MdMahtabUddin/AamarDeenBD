import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";

interface SqliteStatement {
  run: (...args: unknown[]) => { lastInsertRowid: number | bigint };
  get: (...args: unknown[]) => unknown;
  all: (...args: unknown[]) => unknown[];
}

interface SqliteDatabase {
  exec: (sql: string) => void;
  prepare: (sql: string) => SqliteStatement;
}

let dbInstance: SqliteDatabase | null = null;

function resolveDbPath(): string {
  const baseDir = process.env.VERCEL
    ? path.join(os.tmpdir(), "amardeen-data")
    : path.join(process.cwd(), "data");
  if (!fs.existsSync(baseDir)) {
    fs.mkdirSync(baseDir, { recursive: true });
  }
  return path.join(baseDir, "amardeen.db");
}

function hashInitialPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function getDb() {
  if (dbInstance) return dbInstance;
  const sqliteMod = (
    process as unknown as {
      getBuiltinModule?: (id: string) => { DatabaseSync: new (p: string) => SqliteDatabase };
    }
  ).getBuiltinModule?.("node:sqlite");
  if (!sqliteMod) {
    throw new Error("node:sqlite builtin module is not available in this runtime");
  }
  const db = new sqliteMod.DatabaseSync(resolveDbPath());
  db.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'USER',
      provider TEXT NOT NULL DEFAULT 'email',
      preferences_json TEXT NOT NULL DEFAULT '{}',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL,
      expires_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
    CREATE TABLE IF NOT EXISTS dhikr_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      date_key TEXT NOT NULL,
      dhikr_id TEXT NOT NULL,
      count INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(user_id, date_key, dhikr_id)
    );
    CREATE TABLE IF NOT EXISTS amal_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      date_key TEXT NOT NULL,
      completed_json TEXT NOT NULL DEFAULT '[]',
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(user_id, date_key)
    );
    CREATE TABLE IF NOT EXISTS announcements (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title_bn TEXT NOT NULL,
      title_en TEXT NOT NULL,
      body_bn TEXT NOT NULL,
      body_en TEXT NOT NULL,
      active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS content_reports (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      context TEXT NOT NULL,
      details TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'open',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS analytics_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      event_type TEXT NOT NULL,
      target TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS visitor_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      visitor_id TEXT NOT NULL,
      ip TEXT NOT NULL,
      device TEXT NOT NULL,
      os TEXT NOT NULL,
      browser TEXT NOT NULL,
      location TEXT NOT NULL,
      path TEXT NOT NULL,
      date_key TEXT NOT NULL,
      visited_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE INDEX IF NOT EXISTS idx_visitor_date ON visitor_logs(date_key);
    CREATE INDEX IF NOT EXISTS idx_visitor_path ON visitor_logs(path);
  `);

  const countRow = db.prepare("SELECT COUNT(*) as c FROM users").get() as { c: number };
  if (countRow.c === 0) {
    const insertUser = db.prepare(
      "INSERT INTO users (email, name, password_hash, role, provider) VALUES (?, ?, ?, ?, ?)"
    );
    insertUser.run(
      "admin@amardeen.com",
      "AmarDeen Admin",
      hashInitialPassword("Admin@1234"),
      "ADMIN",
      "email"
    );
    insertUser.run(
      "user@amardeen.com",
      "Tariqul Islam",
      hashInitialPassword("User@1234"),
      "USER",
      "email"
    );

    db.prepare(
      "INSERT INTO announcements (title_bn, title_en, body_bn, body_en, active) VALUES (?, ?, ?, ?, 1)"
    ).run(
      "আমার দ্বীন প্ল্যাটফর্মে স্বাগতম",
      "Welcome to AmarDeen",
      "সঠিক নামাজের সময়, কুরআন ও সহীহ দোয়া-হাদিস নিয়ে আপনার প্রতিদিনের দ্বীনি সঙ্গী।",
      "Your daily Islamic companion with accurate prayer times, Quran, and verified Dua & Hadith."
    );
  }

  dbInstance = db;
  return db;
}
