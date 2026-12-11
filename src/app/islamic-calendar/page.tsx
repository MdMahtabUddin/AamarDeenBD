import type { Metadata } from "next";
import { pageMetadata, breadcrumbJsonLd, HOME_CRUMB } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { IslamicCalendar } from "@/components/calendar/IslamicCalendar";

export const metadata: Metadata = pageMetadata({
  title: "ইসলামিক ক্যালেন্ডার — হিজরি তারিখ ও ইসলামিক দিবস",
  description:
    "আজকের হিজরি তারিখ, হিজরি-ইংরেজি মাসিক ক্যালেন্ডার এবং রমজান, ঈদুল ফিতর, ঈদুল আযহা, আশুরা ও আরাফার দিনসহ গুরুত্বপূর্ণ ইসলামিক তারিখ জানুন।",
  path: "/islamic-calendar",
  keywords: ["ইসলামিক ক্যালেন্ডার", "হিজরি তারিখ", "আজকের হিজরি তারিখ", "Islamic calendar", "Hijri date today"],
});

export default function IslamicCalendarPage() {
  return (
    <div className="space-y-6 animate-fade-up">
      <JsonLd data={breadcrumbJsonLd([HOME_CRUMB, { name: "ইসলামিক ক্যালেন্ডার", path: "/islamic-calendar" }])} />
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
