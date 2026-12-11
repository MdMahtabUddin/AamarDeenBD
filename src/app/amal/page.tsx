import type { Metadata } from "next";
import { pageMetadata, breadcrumbJsonLd, HOME_CRUMB } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ProgressCard } from "@/components/amal/ProgressCard";

export const metadata: Metadata = pageMetadata({
  title: "দৈনিক আমল চেকলিস্ট — Daily Amal Tracker",
  description:
    "প্রতিদিনের নামাজ, কুরআন তিলাওয়াত, যিকির, ইস্তিগফার, দরূদ ও সদকার আমল ট্র্যাক করুন সহজ চেকলিস্টে — নিয়মিত ইবাদতে অভ্যস্ত হতে সাহায্য করবে।",
  path: "/amal",
  keywords: ["দৈনিক আমল", "আমল চেকলিস্ট", "Daily amal tracker"],
});

export default function AmalPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-up">
      <JsonLd data={breadcrumbJsonLd([HOME_CRUMB, { name: "দৈনিক আমল", path: "/amal" }])} />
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
