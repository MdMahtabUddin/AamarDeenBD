import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

const baseMetadata = pageMetadata({
  title: "দোয়া — সহীহ মাসনূন দোয়ার সংকলন (Authentic Duas in Bangla)",
  description:
    "সকাল-সন্ধ্যা, ঘুম, খাওয়া, সফর, অসুস্থতা, রিযিকসহ প্রতিদিনের সহীহ দোয়া আরবি, বাংলা উচ্চারণ, অর্থ ও রেফারেন্সসহ পড়ুন। Hisnul Muslim-এর দোয়া বাংলায়।",
  path: "/dua",
  keywords: ["দোয়া", "মাসনূন দোয়া", "সকালের দোয়া", "সন্ধ্যার দোয়া", "Dua Bangla", "Hisnul Muslim Bangla"],
});

// Re-apply the title template so dynamic child pages (surah/dua category/article)
// keep the "| AmarDeen (আমার দ্বীন)" suffix.
export const metadata: Metadata = {
  ...baseMetadata,
  title: {
    default: baseMetadata.title as string,
    template: "%s | AmarDeen (আমার দ্বীন)",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
