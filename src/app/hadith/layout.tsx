import type { Metadata } from "next";
import { pageMetadata, breadcrumbJsonLd, HOME_CRUMB } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "হাদিস — সহীহ হাদিস বাংলায় (Hadith in Bangla)",
  description:
    "সহীহ বুখারী, সহীহ মুসলিমসহ প্রামাণ্য হাদিস গ্রন্থ থেকে বাছাইকৃত হাদিস বাংলা অনুবাদ ও রেফারেন্সসহ পড়ুন ও খুঁজুন।",
  path: "/hadith",
  keywords: ["হাদিস", "সহীহ হাদিস", "বুখারী শরীফ", "Hadith Bangla", "Sahih Bukhari Bangla"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([HOME_CRUMB, { name: "হাদিস (Hadith)", path: "/hadith" }])}
      />
      {children}
    </>
  );
}
