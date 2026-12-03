import type { Metadata } from "next";
import { ZakatCalculator } from "@/components/zakat/ZakatCalculator";

export const metadata: Metadata = {
  title: "Zakat Calculator — যাকাত ক্যালকুলেটর",
  description:
    "Calculate your estimated annual Zakat (2.5%) on cash, bank balance, gold, silver, business assets, and investments.",
  alternates: { canonical: "/zakat-calculator" },
};

export default function ZakatPage() {
  return (
    <div className="space-y-6 animate-fade-up">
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
