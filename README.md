# 🌙 AmarDeen (আমার দ্বীন)

**“আপনার প্রতিদিনের দ্বীনি সঙ্গী” — Your Daily Islamic Companion**

AmarDeen is a modern, bilingual (Bangla & English), responsive full-stack Islamic web platform designed primarily for Muslims in Bangladesh while supporting users worldwide.

## ✨ Core Features

- **Astronomical Prayer Times & Qibla**: Powered by `adhan` with live countdowns, Today/Tomorrow/Monthly calendars, Bangladesh city SEO routes (`/bd/prayer-times/dhaka`, etc.), calculation method/Madhab settings, browser prayer alerts, and interactive Qibla Compass.
- **Holy Quran (114 Surahs)**:
  - Arabic Uthmani script, **Bangla Pronunciation**, Bangla & English translations, and Tafsir notes.
  - **Continuous Ayah-by-Ayah Auto-Play** with floating sticky audio player, speed (`0.75x–1.25x`), repeat, and selectable reciters.
  - **Voice Recitation Check**: Recite aloud (`ar-SA`) to verify pronunciation with word-by-word Pass / Try Again feedback.
- **Asma ul-Husna (99 Names of Allah)**: Searchable cards with Arabic, Bangla pronunciation, and meanings (`/names-of-allah`).
- **Verified Dua & Hadith Libraries**: Categorized supplications and graded Hadith (`Sahih`/`Hasan`) with authentic references, bookmarking, copy, and share.
- **Dhikr Counter & Daily Amal Checklist**: Persistent daily Tasbih counter (with haptic tap feedback) and respectful habit tracker with streaks.
- **Zakat Calculator & Ramadan Companion**: 2.5% Zakat estimation with scholarly disclaimer; Sehri/Iftar countdown, Ramadan Quran plan, Taraweeh, Fidya, and Laylatul Qadr guide.
- **Islamic Knowledge Q&A & Ask AmarDeen AI**: Well-referenced articles noting Madhhab differences + source-grounded AI assistant with mandatory non-fatwa disclaimer.
- **Nearby Mosques & Hijri Calendar**: Real OpenStreetMap Overpass API mosque lookup and interactive Hijri/Gregorian calendar.
- **PWA, SEO & Role-Protected Admin Panel**: Offline service worker, dynamic sitemap/robots, SQLite-backed accounts, and admin dashboard.

## 🚀 Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` (or `npx next dev -p 3005`).

## ☁️ Deploy on Vercel

1. Import `MdMahtabUddin/AamarDeenBD` at [vercel.com/new](https://vercel.com/new).
2. Click **Deploy** (configured with Node `24.x` and `/tmp` SQLite fallback for serverless environments).
