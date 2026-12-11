import type { Metadata } from "next";
import { pageMetadata, breadcrumbJsonLd, HOME_CRUMB } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ZakatCalculator } from "@/components/zakat/ZakatCalculator";

export const metadata: Metadata = pageMetadata({
  title: "যাকাত ক্যালকুলেটর — যাকাত হিসাব করুন (Zakat Calculator Bangladesh)",
  description:
    "নগদ টাকা, ব্যাংক ব্যালান্স, সোনা-রূপা, ব্যবসায়িক সম্পদ ও বিনিয়োগের উপর বার্ষিক ২.৫% যাকাতের পরিমাণ ও নিসাব সহজে হিসাব করুন।",
  path: "/zakat-calculator",
  keywords: ["যাকাত ক্যালকুলেটর", "যাকাত হিসাব", "যাকাতের নিসাব", "Zakat calculator Bangladesh"],
});

export default function ZakatPage() {
  return (
    <div className="space-y-6 animate-fade-up">
      <JsonLd data={breadcrumbJsonLd([HOME_CRUMB, { name: "যাকাত ক্যালকুলেটর", path: "/zakat-calculator" }])} />
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-emerald-950 dark:text-emerald-50">
          💰 Zakat Calculator / যাকাত ক্যালকুলেটর
        </h1>
        <p className="text-sm text-slate-600 dark:text-emerald-100/70">
          Estimate your annual 2.5% Zakat obligation accurately
        </p>
      </div>
      <ZakatCalculator />
    </div>
  );
}
