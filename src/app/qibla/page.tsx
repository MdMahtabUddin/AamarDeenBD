import type { Metadata } from "next";
import { QiblaCompass } from "@/components/qibla/QiblaCompass";

export const metadata: Metadata = {
  title: "Qibla Finder — কিবলা কম্পাস",
  description:
    "Find the accurate Qibla direction from North and distance to the Kaaba from your location in Bangladesh or worldwide.",
  alternates: { canonical: "/qibla" },
};

export default function QiblaPage() {
  return (
    <div className="space-y-6 animate-fade-up">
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
