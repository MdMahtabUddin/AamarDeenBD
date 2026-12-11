import type { Metadata } from "next";
import { pageMetadata, breadcrumbJsonLd, HOME_CRUMB } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PrayerTimesView } from "@/components/prayer/PrayerTimesView";

export const metadata: Metadata = pageMetadata({
  title: "নামাজের সময়সূচি — আজকের নামাজের সময় (Prayer Times Bangladesh)",
  description:
    "বাংলাদেশের ঢাকা, চট্টগ্রাম, সিলেটসহ সব শহরের আজকের ফজর, সূর্যোদয়, যোহর, আসর, মাগরিব ও এশার নামাজের সঠিক সময় এবং মাসিক সময়সূচি দেখুন।",
  path: "/prayer-times",
  keywords: ["নামাজের সময়", "নামাজের সময়সূচি", "আজকের নামাজের সময়", "ঢাকার নামাজের সময়", "Prayer times Bangladesh", "Namaz time Dhaka"],
});

export default function PrayerTimesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([HOME_CRUMB, { name: "নামাজের সময়সূচি", path: "/prayer-times" }])} />
      <PrayerTimesView />
    </>
  );
}
