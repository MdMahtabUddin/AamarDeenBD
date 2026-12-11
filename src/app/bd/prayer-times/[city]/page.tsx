import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BANGLADESH_CITIES } from "@/lib/services/prayer";
import { PrayerTimesView } from "@/components/prayer/PrayerTimesView";
import { pageMetadata, breadcrumbJsonLd, HOME_CRUMB } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const loc = BANGLADESH_CITIES[city.toLowerCase()];
  if (!loc) return { title: "Prayer Times" };

  const cityBn = loc.nameBn.split(",")[0];
  return pageMetadata({
    title: `${cityBn} নামাজের সময়সূচি — ${loc.city} Prayer Times আজকের`,
    description: `আজ ${cityBn}য় ফজর, সূর্যোদয়, যোহর, আসর, মাগরিব ও এশার নামাজের সঠিক সময় দেখুন। ${loc.city} prayer times today with monthly schedule.`,
    path: `/bd/prayer-times/${city.toLowerCase()}`,
    keywords: [
      `${cityBn} নামাজের সময়`,
      `${loc.city} prayer times`,
      `${loc.city} namaz time`,
      "নামাজের সময়সূচি",
      "Prayer times Bangladesh",
    ],
  });
}

export default async function BangladeshCityPrayerPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const loc = BANGLADESH_CITIES[city.toLowerCase()];
  if (!loc) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          HOME_CRUMB,
          { name: "নামাজের সময়সূচি (Prayer Times)", path: "/prayer-times" },
          { name: `${loc.nameBn.split(",")[0]} নামাজের সময় (${loc.city})`, path: `/bd/prayer-times/${city.toLowerCase()}` },
        ])}
      />
      <PrayerTimesView initialCity={loc} />
    </>
  );
}
