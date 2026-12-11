// Instant Search Engine URL Submission (Bing, Yandex, DuckDuckGo via IndexNow).
// Call GET /api/indexnow after a deploy to submit every sitemap URL.
import { NextResponse } from "next/server";
import sitemap from "@/app/sitemap";

const INDEXNOW_KEY = "aamardeen048fe977731934291847";
const HOST = "aamardeen.vercel.app";

export async function GET() {
  try {
    const urlList = sitemap().map((e) => e.url);

    const res = await fetch("https://api.indexnow.org/IndexNow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: HOST,
        key: INDEXNOW_KEY,
        keyLocation: `https://${HOST}/${INDEXNOW_KEY}.txt`,
        urlList,
      }),
    });

    return NextResponse.json({
      success: res.ok || res.status === 202,
      status: res.status,
      submittedCount: urlList.length,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "IndexNow submission failed",
      },
      { status: 500 }
    );
  }
}
