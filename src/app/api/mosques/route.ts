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

export async function GET(req: NextRequest) {
  const lat = Number(req.nextUrl.searchParams.get("lat"));
  const lng = Number(req.nextUrl.searchParams.get("lng"));

  if (Number.isNaN(lat) || Number.isNaN(lng)) {
    return NextResponse.json({ error: "Valid lat and lng are required" }, { status: 400 });
  }

  try {
    const query = `[out:json][timeout:10];(node["amenity"="place_of_worship"]["religion"="muslim"](around:3000,${lat},${lng});way["amenity"="place_of_worship"]["religion"="muslim"](around:3000,${lat},${lng}););out center 15;`;
    const res = await fetch("https://overpass-api.de/api/interpreter", {
      method: "POST",
      body: `data=${encodeURIComponent(query)}`,
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });

    if (!res.ok) {
      return NextResponse.json({ mosques: [], sourceAvailable: false });
    }

    const data = await res.json();
    const elements = Array.isArray(data.elements) ? data.elements : [];

    const mosques: MosqueItem[] = elements
      .map((el: { id: number; lat?: number; lon?: number; center?: { lat: number; lon: number }; tags?: Record<string, string> }) => {
        const mLat = el.lat ?? el.center?.lat;
        const mLng = el.lon ?? el.center?.lon;
        if (typeof mLat !== "number" || typeof mLng !== "number") return null;
        const tags = el.tags ?? {};
        const name = tags["name:bn"] || tags["name"] || tags["name:en"] || "Masjid";
        const address = [tags["addr:street"], tags["addr:suburb"], tags["addr:city"]]
          .filter(Boolean)
          .join(", ");
        return {
          id: String(el.id),
          name,
          distanceKm: haversineKm(lat, lng, mLat, mLng),
          address: address || `${mLat.toFixed(4)}, ${mLng.toFixed(4)}`,
          lat: mLat,
          lng: mLng,
        };
      })
      .filter(Boolean)
      .sort((a: MosqueItem, b: MosqueItem) => a.distanceKm - b.distanceKm);

    return NextResponse.json({ mosques, sourceAvailable: true });
  } catch {
    return NextResponse.json({ mosques: [], sourceAvailable: false });
  }
}
