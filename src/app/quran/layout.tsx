import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

const baseMetadata = pageMetadata({
  title: "আল-কুরআন — বাংলা অনুবাদ ও তিলাওয়াত (Quran in Bangla)",
  description:
    "পবিত্র আল-কুরআনের ১১৪টি সূরা পড়ুন আরবি মূল পাঠ, বাংলা উচ্চারণ, বাংলা ও ইংরেজি অনুবাদ এবং অডিও তিলাওয়াতসহ। সূরা আল-ফাতিহা থেকে সূরা আন-নাস — সব সূরা এক জায়গায়।",
  path: "/quran",
  keywords: ["কুরআন", "আল-কুরআন", "বাংলা কুরআন", "Quran Bangla", "সূরা", "Quran with Bangla translation"],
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
