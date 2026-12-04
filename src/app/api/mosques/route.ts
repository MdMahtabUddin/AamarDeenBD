import { NextRequest, NextResponse } from "next/server";
import { MosqueItem } from "@/lib/types";

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 100) / 100;
}

/**
 * Real, well-known mosques in Bangladesh recognized for having separate women's prayer areas.
 * Exact Jummah timings and gate entry rules should be confirmed locally.
 */
const VERIFIED_WOMEN_FRIENDLY_MOSQUES: Array<{
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  womenNoteBn: string;
  womenNoteEn: string;
}> = [
  {
    id: "bd-baitul-mukarram",
    name: "বায়তুল মোকাররম জাতীয় মসজিদ (Baitul Mukarram National Mosque)",
    address: "Purana Paltan, Dhaka 1000",
    lat: 23.7294,
    lng: 90.4126,
    womenNoteBn: "মহিলাদের জন্য পৃথক নামাজ ও জুমুআর ব্যবস্থা রয়েছে (দক্ষিণ-পূর্ব গেট সংলগ্ন নির্ধারিত স্থান)।",
    womenNoteEn: "Has a dedicated women's prayer section including Jummah (confirm entry gate locally).",
  },
  {
    id: "bd-du-central",
    name: "ঢাকা বিশ্ববিদ্যালয় কেন্দ্রীয় মসজিদ (DU Central Mosque)",
    address: "University of Dhaka, Shahbagh, Dhaka",
    lat: 23.7336,
    lng: 90.3944,
    womenNoteBn: "মহিলাদের জন্য পৃথক নামাজের জায়গা ও জুমুআর ব্যবস্থা আছে।",
    womenNoteEn: "Separate prayer area available for women including Jummah.",
  },
  {
    id: "bd-gulshan-azad",
    name: "গুলশান সেন্ট্রাল মসজিদ — আজাদ মসজিদ (Gulshan Central Mosque)",
    address: "Road 46 / Gulshan 2, Dhaka 1212",
    lat: 23.7946,
    lng: 90.4143,
    womenNoteBn: "মহিলাদের জন্য আলাদা তলা/পৃথক প্রবেশপথসহ জুমুআ ও দৈনিক নামাজের ব্যবস্থা রয়েছে।",
    womenNoteEn: "Dedicated women's prayer floor with separate entrance for daily prayers and Jummah.",
  },
  {
    id: "bd-banani-central",
    name: "বনানী কেন্দ্রীয় জামে মসজিদ (Banani Central Jame Masjid)",
    address: "Road 11 / Block D, Banani, Dhaka 1213",
    lat: 23.7937,
    lng: 90.4066,
    womenNoteBn: "মহিলাদের জন্য পৃথক নামাজ ও জুমুআর স্থান রয়েছে।",
    womenNoteEn: "Has separate women's prayer section for daily prayers and Jummah.",
  },
  {
    id: "bd-sobhanbagh",
    name: "সুবহানবাগ জামে মসজিদ (Sobhanbagh Jame Masjid)",
    address: "Mirpur Road, Sobhanbagh, Dhanmondi, Dhaka",
    lat: 23.7532,
    lng: 90.3765,
    womenNoteBn: "মহিলাদের জন্য পৃথক অংশে নামাজ ও জুমুআ আদায়ের সুবিধা রয়েছে।",
    womenNoteEn: "Separate women's section available for daily prayers and Jummah.",
  },
  {
    id: "bd-taqwa-dhanmondi",
    name: "তাকওয়া মসজিদ ধানমন্ডি (Taqwa Masjid, Dhanmondi 12A)",
    address: "Road 12A, Dhanmondi, Dhaka 1209",
    lat: 23.7486,
    lng: 90.3712,
    womenNoteBn: "মহিলাদের জন্য পৃথক নামাজ ও জুমুআর ব্যবস্থা রয়েছে।",
    womenNoteEn: "Dedicated prayer area for women including Jummah.",
  },
  {
    id: "bd-bashundhara-central",
    name: "বসুন্ধরা কেন্দ্রীয় জামে মসজিদ (Bashundhara Markaz / Central Mosque)",
    address: "Block C/N, Bashundhara R/A, Dhaka",
    lat: 23.8165,
    lng: 90.4316,
    womenNoteBn: "মহিলাদের জন্য পৃথক নামাজের জায়গা রয়েছে (জুমুআর সময়স্থান যাচাই করুন)।",
    womenNoteEn: "Dedicated women's prayer space available (verify local Jummah floor).",
  },
  {
    id: "bd-uttara-sec7",
    name: "উত্তরা সেক্টর ৭ কেন্দ্রীয় মসজিদ (Uttara Sector 7 Central Masjid)",
    address: "Sector 7, Uttara, Dhaka 1230",
    lat: 23.8693,
    lng: 90.3982,
    womenNoteBn: "মহিলাদের জন্য আলাদা নামাজ ও জুমুআর স্থান রয়েছে।",
    womenNoteEn: "Separate women's prayer section available.",
  },
  {
    id: "bd-mirpur-central",
    name: "মিরপুর ১১ কেন্দ্রীয় জামে মসজিদ / বায়তুল মামুর (Mirpur 11)",
    address: "Mirpur 11, Dhaka 1216",
    lat: 23.8188,
    lng: 90.3654,
    womenNoteBn: "কিছু অংশে মহিলাদের নামাজের ব্যবস্থা রয়েছে (স্থানীয়ভাবে নিশ্চিত হয়ে নিন)।",
    womenNoteEn: "Women's prayer facility available (please confirm entry locally).",
  },
  {
    id: "bd-ctg-anderkilla",
    name: "আন্দরকিল্লা শাহী জামে মসজিদ (Anderkilla Shahi Jame Masjid)",
    address: "Anderkilla, Chattogram",
    lat: 22.3396,
    lng: 91.8351,
    womenNoteBn: "মসজিদ প্রাঙ্গণে মহিলাদের নামাজের নির্ধারিত স্থান রয়েছে।",
    womenNoteEn: "Designated prayer space for women available.",
  },
  {
    id: "bd-sylhet-dargah",
    name: "হযরত শাহজালাল (রহ.) দরগাহ মসজিদ (Shahjalal Dargah Masjid)",
    address: "Dargah Gate, Sylhet",
    lat: 24.9016,
    lng: 91.8686,
    womenNoteBn: "মহিলাদের জন্য পৃথক নামাজের স্থান রয়েছে।",
    womenNoteEn: "Has a separate prayer area for women.",
  },
];

async function queryOverpass(lat: number, lng: number) {
  const query = `[out:json][timeout:10];(node["amenity"="place_of_worship"]["religion"="muslim"](around:4500,${lat},${lng});way["amenity"="place_of_worship"]["religion"="muslim"](around:4500,${lat},${lng}););out center 25;`;
  const endpoints = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
  ];

  for (const url of endpoints) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 6500);
      const res = await fetch(url, {
        method: "POST",
        body: `data=${encodeURIComponent(query)}`,
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        signal: controller.signal,
      });
      clearTimeout(timeout);
      if (res.ok) {
        const data = await res.json();
        return { elements: Array.isArray(data.elements) ? data.elements : [], ok: true };
      }
    } catch {
      // Try next mirror
    }
  }
  return { elements: [], ok: false };
}

export async function GET(req: NextRequest) {
  const lat = Number(req.nextUrl.searchParams.get("lat"));
  const lng = Number(req.nextUrl.searchParams.get("lng"));

  if (Number.isNaN(lat) || Number.isNaN(lng)) {
    return NextResponse.json({ error: "Valid lat and lng are required" }, { status: 400 });
  }

  const { elements, ok } = await queryOverpass(lat, lng);

  const osmMosques: MosqueItem[] = elements
    .map(
      (el: {
        id: number;
        lat?: number;
        lon?: number;
        center?: { lat: number; lon: number };
        tags?: Record<string, string>;
      }) => {
        const mLat = el.lat ?? el.center?.lat;
        const mLng = el.lon ?? el.center?.lon;
        if (typeof mLat !== "number" || typeof mLng !== "number") return null;
        const tags = el.tags ?? {};
        const name = tags["name:bn"] || tags["name"] || tags["name:en"] || "Masjid";
        const address = [tags["addr:street"], tags["addr:suburb"], tags["addr:city"]]
          .filter(Boolean)
          .join(", ");
        const hasWomenTag =
          tags["female"] === "yes" ||
          tags["women"] === "yes" ||
          tags["female:prayer"] === "yes";

        return {
          id: `osm-${el.id}`,
          name,
          distanceKm: haversineKm(lat, lng, mLat, mLng),
          address: address || `${mLat.toFixed(4)}, ${mLng.toFixed(4)}`,
          lat: mLat,
          lng: mLng,
          womenPrayer: hasWomenTag,
          womenNoteBn: hasWomenTag
            ? "OpenStreetMap তথ্য অনুযায়ী মহিলাদের নামাজের ব্যবস্থা রয়েছে।"
            : undefined,
          womenNoteEn: hasWomenTag
            ? "Tagged on OpenStreetMap with women's prayer access."
            : undefined,
          source: "openstreetmap" as const,
        };
      }
    )
    .filter(Boolean) as MosqueItem[];

  // Include verified women-friendly mosques sorted by distance (within 30km, or top nearest if in Bangladesh)
  const womenDirectory: MosqueItem[] = VERIFIED_WOMEN_FRIENDLY_MOSQUES.map((m) => ({
    id: m.id,
    name: m.name,
    distanceKm: haversineKm(lat, lng, m.lat, m.lng),
    address: m.address,
    lat: m.lat,
    lng: m.lng,
    womenPrayer: true,
    womenNoteBn: m.womenNoteBn,
    womenNoteEn: m.womenNoteEn,
    source: "verified-directory" as const,
  })).filter((m) => m.distanceKm <= 50);

  // Merge without close coordinate duplicates
  const combined: MosqueItem[] = [...womenDirectory];
  for (const osm of osmMosques) {
    const duplicate = combined.some(
      (existing) => haversineKm(existing.lat, existing.lng, osm.lat, osm.lng) < 0.15
    );
    if (!duplicate) combined.push(osm);
  }

  combined.sort((a, b) => a.distanceKm - b.distanceKm);

  return NextResponse.json({
    mosques: combined,
    sourceAvailable: ok || womenDirectory.length > 0,
  });
}
