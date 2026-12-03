import type { Metadata } from "next";
import { ProgressCard } from "@/components/amal/ProgressCard";

export const metadata: Metadata = {
  title: "Daily Amal Checklist — দৈনিক আমল",
  description: "Track your daily prayers, Quran reading, Adhkar, Istighfar, Durood, and charity respectfully.",
  alternates: { canonical: "/amal" },
};

export default function AmalPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-up">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-emerald-950 dark:text-emerald-50">
          ✅ Islamic Daily Amal / দৈনিক আমল
        </h1>
        <p className="text-sm text-slate-600 dark:text-emerald-100/70">
          A gentle, private daily checklist to help stay consistent with your worship.
        </p>
      </div>
      <ProgressCard />
    </div>
  );
}
