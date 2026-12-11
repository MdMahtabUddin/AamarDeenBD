import type { Metadata } from "next";
import { pageMetadata, breadcrumbJsonLd, HOME_CRUMB } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "রমজান — সেহরি ও ইফতারের সময়সূচি (Ramadan Calendar Bangladesh)",
  description:
    "বাংলাদেশে রমজান মাসের সেহরি ও ইফতারের সময়, রোজার ক্যালেন্ডার, রমজানের দোয়া, তারাবীহ ও লাইলাতুল কদরের আমল — সব এক পেজে।",
  path: "/ramadan",
  keywords: ["রমজান", "সেহরির সময়", "ইফতারের সময়", "Ramadan Bangladesh", "Sehri Iftar time"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([HOME_CRUMB, { name: "রমজান (Ramadan)", path: "/ramadan" }])}
      />
      {children}
    </>
  );
}
