import { ImageResponse } from "next/og";

export const alt = "AmarDeen (আমার দ্বীন) — Prayer Times, Quran, Dua, Hadith, Zakat & Qibla";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #022c22 0%, #047857 60%, #065f46 100%)",
          color: "#ecfdf5",
          fontFamily: "sans-serif",
          padding: 64,
        }}
      >
        {/* Crescent mark (same path as public/icon.svg) */}
        <svg width="150" height="150" viewBox="0 0 128 128" style={{ marginBottom: 36 }}>
          <path
            d="M78 28c-20 4-34 22-30 42s22 34 42 30c-14 8-32 4-42-10s-6-34 8-44c7-5 15-8 22-18z"
            fill="#fbbf24"
          />
        </svg>
        <div style={{ display: "flex", fontSize: 96, fontWeight: 800, letterSpacing: -2 }}>
          AmarDeen
        </div>
        <div style={{ display: "flex", fontSize: 34, color: "#a7f3d0", marginTop: 10 }}>
          Your Daily Islamic Companion
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 28,
            color: "#d1fae5",
            marginTop: 34,
            padding: "14px 30px",
            borderRadius: 999,
            border: "2px solid rgba(167,243,208,0.45)",
          }}
        >
          Prayer Times · Quran · Dua · Hadith · Dhikr · Qibla · Zakat
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#6ee7b7", marginTop: 30 }}>
          aamardeen.vercel.app
        </div>
      </div>
    ),
    { ...size }
  );
}
