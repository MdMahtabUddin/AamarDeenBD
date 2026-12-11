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
 * Exact Jummah timings and entry gates should be confirmed locally.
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

async function queryNominatim(lat: number, lng: number, delta = 0.035): Promise<MosqueItem[]> {
  // Tight box around the exact location by default; callers widen it only
  // when an area has too few mapped mosques nearby.
  const viewbox = `${lng - delta},${lat + delta},${lng + delta},${lat - delta}`;
  const terms = ["মসজিদ", "জামে মসজিদ", "জামে", "jame masjid", "masjid", "mosque"];
  const headers = {
    Accept: "application/json",
    "User-Agent": "AmarDeenApp/1.0 (https://aamardeen.vercel.app)",
  };

  const results = await Promise.allSettled(
    terms.map(async (term) => {
      const controller = new AbortController();
      const t = setTimeout(() => controller.abort(), 5000);
      try {
        const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
          term
        )}&format=jsonv2&limit=50&bounded=1&viewbox=${viewbox}`;
        const res = await fetch(url, { headers, signal: controller.signal });
        if (!res.ok) return [];
        return (await res.json()) as Array<{
          place_id: number;
          lat: string;
          lon: string;
          name?: string;
          display_name?: string;
          category?: string;
          type?: string;
        }>;
      } finally {
        clearTimeout(t);
      }
    })
  );

  const items: MosqueItem[] = [];
  for (const r of results) {
    if (r.status !== "fulfilled") continue;
    for (const el of r.value) {
      // Strictly keep real places of worship / mosques, skip roads or residential blocks
      const isPlaceOfWorship =
        el.category === "amenity" ||
        el.type === "place_of_worship" ||
        el.type === "mosque";
      if (!isPlaceOfWorship) continue;

      const mLat = Number(el.lat);
      const mLng = Number(el.lon);
      if (Number.isNaN(mLat) || Number.isNaN(mLng)) continue;

      items.push({
        id: `nom-${el.place_id}`,
        name: el.name || "Masjid",
        distanceKm: haversineKm(lat, lng, mLat, mLng),
        address:
          el.display_name
            ?.split(",")
            .slice(1, 4)
            .map((s) => s.trim())
            .join(", ") || `${mLat.toFixed(4)}, ${mLng.toFixed(4)}`,
        lat: mLat,
        lng: mLng,
        womenPrayer: false,
        source: "openstreetmap",
      });
    }
  }
  return items;
}

async function queryOverpassAround(
  lat: number,
  lng: number,
  radiusMeters: number
): Promise<{ items: MosqueItem[]; ok: boolean }> {
  const around = `around:${radiusMeters},${lat},${lng}`;
  const query = `[out:json][timeout:8];(nwr["amenity"="place_of_worship"]["religion"="muslim"](${around});nwr["building"="mosque"](${around}););out center 60;`;
  const endpoints = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
  ];
  const headers = {
    "Content-Type": "application/x-www-form-urlencoded",
    Accept: "application/json",
    "User-Agent": "AmarDeenApp/1.0 (https://aamardeen.vercel.app)",
  };

  const attempt = async (url: string): Promise<MosqueItem[]> => {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 6000);
      const res = await fetch(url, {
        method: "POST",
        body: `data=${encodeURIComponent(query)}`,
        headers,
        signal: controller.signal,
      });
      clearTimeout(timeout);
      if (res.ok) {
        const data = await res.json();
        const elements = Array.isArray(data.elements) ? data.elements : [];
        const items: MosqueItem[] = elements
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
        return items;
      }
      throw new Error(`Overpass mirror failed: ${res.status}`);
  };
  try {
    const items = await Promise.any(endpoints.map(attempt));
    return { items, ok: true };
  } catch {
    return { items: [], ok: false };
  }
}

export async function GET(req: NextRequest) {
  const lat = Number(req.nextUrl.searchParams.get("lat"));
  const lng = Number(req.nextUrl.searchParams.get("lng"));

  if (Number.isNaN(lat) || Number.isNaN(lng)) {
    return NextResponse.json({ error: "Valid lat and lng are required" }, { status: 400 });
  }

  // Search tightly around the exact location first (e.g. Mohammadpur or
  // Dhanmondi), expanding the radius only until enough nearby mosques are
  // found, so the closest ones are always suggested first.
  const [overpassRes, firstNominatimItems] = await Promise.all([
    queryOverpassAround(lat, lng, 3000),
    queryNominatim(lat, lng),
  ]);
  // Every area works the same way: exact location first, nearest mosques
  // first. Areas with sparse map data automatically widen the search box
  // until there are enough nearby suggestions.
  let nominatimItems = firstNominatimItems;
  const nearbyCount = [...overpassRes.items, ...nominatimItems].filter(
    (m) => m.distanceKm <= 5
  ).length;
  if (nearbyCount < 12) {
    const widerItems = await queryNominatim(lat, lng, 0.09);
    nominatimItems = [...nominatimItems, ...widerItems];
  }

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
  })).filter((m) => m.distanceKm <= 25);

  // Merge all nearby mosques without near-coordinate duplicates
  const allMosques: MosqueItem[] = [...womenDirectory];
  for (const candidate of [...overpassRes.items, ...nominatimItems]) {
    const duplicate = allMosques.some(
      (existing) => haversineKm(existing.lat, existing.lng, candidate.lat, candidate.lng) < 0.08
    );
    if (!duplicate) {
      allMosques.push(candidate);
    }
  }

  allMosques.sort((a, b) => a.distanceKm - b.distanceKm);
  const nearestMosques = allMosques.slice(0, 60);

  const womenMosques = nearestMosques.filter((m) => m.womenPrayer);
  const regularMosques = nearestMosques.filter((m) => !m.womenPrayer);

  return NextResponse.json({
    mosques: nearestMosques,
    regularMosques,
    womenMosques,
    sourceAvailable: overpassRes.ok || nominatimItems.length > 0 || womenDirectory.length > 0,
  });
}
