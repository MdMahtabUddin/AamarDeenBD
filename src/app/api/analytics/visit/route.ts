import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";

function parseUserAgent(ua: string): { device: string; os: string; browser: string } {
  const lower = ua.toLowerCase();

  let os = "Unknown OS";
  if (lower.includes("android")) os = "Android";
  else if (lower.includes("iphone") || lower.includes("ipad") || lower.includes("ios")) os = "iOS";
  else if (lower.includes("windows")) os = "Windows";
  else if (lower.includes("mac os") || lower.includes("macintosh")) os = "macOS";
  else if (lower.includes("linux")) os = "Linux";

  let browser = "Browser";
  if (lower.includes("edg/")) browser = "Edge";
  else if (lower.includes("opr/") || lower.includes("opera")) browser = "Opera";
  else if (lower.includes("chrome") && !lower.includes("edg")) browser = "Chrome";
  else if (lower.includes("firefox")) browser = "Firefox";
  else if (lower.includes("safari") && !lower.includes("chrome")) browser = "Safari";

  const isMobile = /mobile|android|iphone|ipad|ipod/i.test(ua);
  const deviceType = isMobile ? "Mobile" : "Desktop";

  return {
    device: `${deviceType} (${os} • ${browser})`,
    os,
    browser,
  };
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = req.headers.get("x-real-ip") || req.headers.get("cf-connecting-ip");
  if (realIp) return realIp.trim();
  return "127.0.0.1";
}

function getLocationFromHeaders(req: NextRequest, ip: string, appCity?: string): string {
  const vercelCity = req.headers.get("x-vercel-ip-city");
  const vercelCountry = req.headers.get("x-vercel-ip-country");
  const cfCountry = req.headers.get("cf-ipcountry");

  if (vercelCity || vercelCountry) {
    const decodedCity = vercelCity ? decodeURIComponent(vercelCity) : "";
    return [decodedCity, vercelCountry].filter(Boolean).join(", ");
  }
  if (cfCountry && cfCountry !== "XX") {
    return cfCountry;
  }
  if (ip === "127.0.0.1" || ip === "::1" || ip.startsWith("::ffff:127.")) {
    return appCity ? `Localhost (${appCity})` : "Localhost";
  }
  return appCity ? `${appCity} (App)` : "Unknown";
}

function getDhakaDateKey(): string {
  try {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Dhaka",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as {
      path?: string;
      visitorId?: string;
      appCity?: string;
    };

    const rawPath = (body.path || "/").slice(0, 200);
    if (rawPath.startsWith("/admin") || rawPath.startsWith("/api")) {
      return NextResponse.json({ ok: true, skipped: true });
    }

    const ip = getClientIp(req);
    const ua = req.headers.get("user-agent") || "";
    const { device, os, browser } = parseUserAgent(ua);
    const location = getLocationFromHeaders(req, ip, body.appCity);
    const visitorId = (body.visitorId || ip).slice(0, 80);
    const dateKey = getDhakaDateKey();

    getDb()
      .prepare(
        `INSERT INTO visitor_logs (visitor_id, ip, device, os, browser, location, path, date_key)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(visitorId, ip, device, os, browser, location, rawPath, dateKey);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
