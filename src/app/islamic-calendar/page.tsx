import type { Metadata } from "next";
import { IslamicCalendar } from "@/components/calendar/IslamicCalendar";

export const metadata: Metadata = {
  title: "Islamic Calendar — ইসলামিক ও হিজরি ক্যালেন্ডার",
  description:
    "Hijri and Gregorian monthly calendar with important Islamic dates including Ramadan, Eid al-Fitr, Eid al-Adha, Ashura, and Arafah.",
  alternates: { canonical: "/islamic-calendar" },
};

export default function IslamicCalendarPage() {
  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-emerald-950 dark:text-emerald-50">
          📅 Islamic Calendar / ইসলামিক ক্যালেন্ডার
        </h1>
        <p className="text-sm text-slate-600 dark:text-emerald-100/70">
          Hijri & Gregorian dates (Note: Lunar dates are subject to local moon sighting)
        </p>
      </div>
      <IslamicCalendar />
    </div>
  );
}
