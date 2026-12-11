import type { Metadata } from "next";
import { pageMetadata, breadcrumbJsonLd, HOME_CRUMB } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { QiblaCompass } from "@/components/qibla/QiblaCompass";

export const metadata: Metadata = pageMetadata({
  title: "কিবলা কম্পাস — কিবলার দিক নির্ণয় (Qibla Finder)",
  description:
    "আপনার অবস্থান থেকে মক্কার কাবা শরীফের সঠিক কিবলার দিক ও দূরত্ব জানুন অনলাইন কিবলা কম্পাসে — বাংলাদেশ বা বিশ্বের যেকোনো জায়গা থেকে।",
  path: "/qibla",
  keywords: ["কিবলা", "কিবলার দিক", "কিবলা কম্পাস", "Qibla finder", "Qibla direction Bangladesh"],
});

export default function QiblaPage() {
  return (
    <div className="space-y-6 animate-fade-up">
      <JsonLd data={breadcrumbJsonLd([HOME_CRUMB, { name: "কিবলা কম্পাস", path: "/qibla" }])} />
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-emerald-950 dark:text-emerald-50">
          🕋 Qibla Finder / কিবলা নির্ণয়
        </h1>
        <p className="text-sm text-slate-600 dark:text-emerald-100/70">
          Accurate bearing toward Masjid al-Haram, Makkah
        </p>
      </div>
      <QiblaCompass />
    </div>
  );
}
