import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

const baseMetadata = pageMetadata({
  title: "ইসলামিক প্রশ্নোত্তর — নামাজ, ওযু ও দ্বীনের মাসআলা",
  description:
    "নামাজের ফরজ কয়টি, ওযুর ফরজ, গোসলের ফরজসহ প্রতিদিনের ইসলামিক প্রশ্নের উত্তর কুরআন-হাদিসের রেফারেন্স ও মাযহাবগত ব্যাখ্যাসহ বাংলায় জানুন।",
  path: "/islamic-questions",
  keywords: ["ইসলামিক প্রশ্নোত্তর", "নামাজের ফরজ", "ওযুর ফরজ", "মাসআলা", "Islamic questions Bangla"],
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
