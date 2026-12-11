import type { Metadata } from "next";
import { pageMetadata, breadcrumbJsonLd, HOME_CRUMB } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { DhikrCounter } from "@/components/dhikr/DhikrCounter";

export const metadata: Metadata = pageMetadata({
  title: "যিকির কাউন্টার — তাসবীহ গণনা (Dhikr & Tasbih Counter)",
  description:
    "সুবহানাল্লাহ, আলহামদুলিল্লাহ, আল্লাহু আকবার, আস্তাগফিরুল্লাহ ও দরূদ শরীফের যিকির গণনা করুন অনলাইন তাসবীহ কাউন্টারে।",
  path: "/dhikr",
  keywords: ["যিকির", "তাসবীহ কাউন্টার", "Dhikr counter", "Tasbih counter online"],
});

export default function DhikrPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-up">
      <JsonLd data={breadcrumbJsonLd([HOME_CRUMB, { name: "যিকির কাউন্টার", path: "/dhikr" }])} />
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-emerald-950 dark:text-emerald-50">
          📿 Daily Dhikr Tracker / দৈনিক যিকির
        </h1>
        <p className="text-sm text-slate-600 dark:text-emerald-100/70">
          “Verily, in the remembrance of Allah do hearts find rest.” (Quran 13:28)
        </p>
      </div>
      <DhikrCounter />
    </div>
  );
}
