import type { Metadata } from "next";
import { pageMetadata, breadcrumbJsonLd, HOME_CRUMB } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "আল্লাহর ৯৯ নাম — অর্থসহ আসমাউল হুসনা (99 Names of Allah)",
  description:
    "আল্লাহ তাআলার ৯৯টি পবিত্র নাম (আসমাউল হুসনা) আরবি, বাংলা উচ্চারণ ও অর্থসহ পড়ুন ও মুখস্থ করুন।",
  path: "/names-of-allah",
  keywords: ["আল্লাহর ৯৯ নাম", "আসমাউল হুসনা", "99 Names of Allah", "Asmaul Husna Bangla"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([HOME_CRUMB, { name: "আল্লাহর ৯৯ নাম", path: "/names-of-allah" }])}
      />
      {children}
    </>
  );
}
