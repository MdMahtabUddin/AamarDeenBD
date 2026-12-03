import type { Metadata } from "next";
import { PrayerTimesView } from "@/components/prayer/PrayerTimesView";

export const metadata: Metadata = {
  title: "Prayer Times — নামাজের সময়সূচি",
  description:
    "Accurate daily & monthly Fajr, Sunrise, Dhuhr, Asr, Maghrib, and Isha prayer times for Bangladesh and worldwide.",
  alternates: { canonical: "/prayer-times" },
};

export default function PrayerTimesPage() {
  return <PrayerTimesView />;
}
