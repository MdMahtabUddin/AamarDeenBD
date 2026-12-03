import type { Metadata } from "next";
import { DhikrCounter } from "@/components/dhikr/DhikrCounter";

export const metadata: Metadata = {
  title: "Daily Dhikr Counter — দৈনিক যিকির",
  description:
    "Interactive Tasbih & Dhikr counter for SubhanAllah, Alhamdulillah, Allahu Akbar, Astaghfirullah, and Durood.",
  alternates: { canonical: "/dhikr" },
};

export default function DhikrPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-up">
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
