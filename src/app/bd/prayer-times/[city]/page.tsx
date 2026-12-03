import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BANGLADESH_CITIES } from "@/lib/services/prayer";
import { PrayerTimesView } from "@/components/prayer/PrayerTimesView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const loc = BANGLADESH_CITIES[city.toLowerCase()];
  if (!loc) return { title: "Prayer Times" };

  return {
    title: `${loc.city} Prayer Times — ${loc.nameBn} নামাজের সময়সূচি`,
    description: `Today's accurate Fajr, Dhuhr, Asr, Maghrib, and Isha prayer times in ${loc.name}.`,
    alternates: { canonical: `/bd/prayer-times/${city.toLowerCase()}` },
  };
}

export default async function BangladeshCityPrayerPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const loc = BANGLADESH_CITIES[city.toLowerCase()];
  if (!loc) notFound();

  return <PrayerTimesView initialCity={loc} />;
}
