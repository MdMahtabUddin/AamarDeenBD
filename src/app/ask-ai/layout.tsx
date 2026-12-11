import type { Metadata } from "next";
import { pageMetadata, breadcrumbJsonLd, HOME_CRUMB } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "ইসলামিক প্রশ্ন জিজ্ঞাসা করুন — Ask AI",
  description:
    "দ্বীনি বিষয়ে আপনার প্রশ্নের প্রাথমিক ধারণা নিন কুরআন-হাদিসভিত্তিক উত্তরে। জটিল মাসআলায় অবশ্যই যোগ্য আলেমের পরামর্শ নিন।",
  path: "/ask-ai",
  keywords: ["ইসলামিক প্রশ্ন", "Ask AI Islam", "দ্বীনি প্রশ্ন"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([HOME_CRUMB, { name: "প্রশ্ন জিজ্ঞাসা (Ask AI)", path: "/ask-ai" }])}
      />
      {children}
    </>
  );
}
