import type { Metadata } from "next";
import { pageMetadata, breadcrumbJsonLd, HOME_CRUMB } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "মসজিদ খুঁজুন — কাছের মসজিদের অবস্থান (Find Mosques Near You)",
  description:
    "আপনার আশেপাশের মসজিদ খুঁজুন মানচিত্রে — বাংলাদেশসহ বিশ্বের মসজিদের অবস্থান, দিকনির্দেশনা ও দূরত্ব জানুন।",
  path: "/mosques",
  keywords: ["মসজিদ", "কাছের মসজিদ", "Mosque near me", "Find mosque Bangladesh"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([HOME_CRUMB, { name: "মসজিদ খুঁজুন (Mosques)", path: "/mosques" }])}
      />
      {children}
    </>
  );
}
