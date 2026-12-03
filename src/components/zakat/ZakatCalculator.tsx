"use client";

import React, { useState } from "react";
import { Calculator, AlertTriangle } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";

export function ZakatCalculator() {
  const { lang } = useApp();
  const [cash, setCash] = useState("");
  const [bank, setBank] = useState("");
  const [gold, setGold] = useState("");
  const [silver, setSilver] = useState("");
  const [business, setBusiness] = useState("");
  const [investments, setInvestments] = useState("");
  const [receivables, setReceivables] = useState("");
  const [other, setOther] = useState("");

  const [debts, setDebts] = useState("");
  const [liabilities, setLiabilities] = useState("");
  const [nisabThreshold, setNisabThreshold] = useState("105000"); // Editable BDT Silver Nisab estimate

  const num = (v: string) => Math.max(0, parseFloat(v) || 0);

  const totalAssets =
    num(cash) +
    num(bank) +
    num(gold) +
    num(silver) +
    num(business) +
    num(investments) +
    num(receivables) +
    num(other);

  const totalDeductions = num(debts) + num(liabilities);
  const netZakatable = Math.max(0, totalAssets - totalDeductions);
  const nisab = num(nisabThreshold);
  const eligible = netZakatable >= nisab && nisab > 0;
  const estimatedZakat = eligible ? netZakatable * 0.025 : 0;

  const assetFields = [
    { labelBn: "হাতে থাকা নগদ টাকা", labelEn: "Cash in Hand", val: cash, set: setCash },
    { labelBn: "ব্যাংক ব্যালেন্স", labelEn: "Bank Balance", val: bank, set: setBank },
    { labelBn: "স্বর্ণের বাজারমূল্য", labelEn: "Gold Value", val: gold, set: setGold },
    { labelBn: "রৌপ্যের বাজারমূল্য", labelEn: "Silver Value", val: silver, set: setSilver },
    { labelBn: "ব্যবসায়িক পণ্য/সম্পদ", labelEn: "Business Assets / Inventory", val: business, set: setBusiness },
    { labelBn: "শেয়ার ও বিনিয়োগ", labelEn: "Investments / Shares", val: investments, set: setInvestments },
    { labelBn: "পাওনা টাকা (আদায়যোগ্য)", labelEn: "Receivables", val: receivables, set: setReceivables },
    { labelBn: "অন্যান্য যাকাতযোগ্য সম্পদ", labelEn: "Other Zakatable Assets", val: other, set: setOther },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Inputs */}
        <div className="lg:col-span-2 rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-6 shadow-xs space-y-6">
          <div>
            <h2 className="font-bold text-lg text-emerald-950 dark:text-emerald-50 mb-4 flex items-center gap-2">
              <Calculator className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
              <span>{lang === "bn" ? "যাকাতযোগ্য সম্পদ" : "Zakatable Assets"}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {assetFields.map((f) => (
                <label key={f.labelEn} className="block space-y-1.5">
                  <span className="text-xs font-medium text-slate-600 dark:text-emerald-100/75">
                    {lang === "bn" ? f.labelBn : f.labelEn}
                  </span>
                  <input
                    type="number"
                    min="0"
                    placeholder="0"
                    value={f.val}
                    onChange={(e) => f.set(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-900/15 dark:border-emerald-400/20 bg-emerald-50/30 dark:bg-emerald-950/30 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </label>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-emerald-900/10 dark:border-emerald-400/10">
            <h3 className="font-bold text-base text-emerald-950 dark:text-emerald-50 mb-4">
              {lang === "bn" ? "বাদযোগ্য ঋণ ও দায়" : "Deductions (Debts & Liabilities)"}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-slate-600 dark:text-emerald-100/75">
                  {lang === "bn" ? "পরিশোধযোগ্য ঋণ" : "Eligible Debts"}
                </span>
                <input
                  type="number"
                  min="0"
                  placeholder="0"
                  value={debts}
                  onChange={(e) => setDebts(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-900/15 dark:border-emerald-400/20 bg-emerald-50/30 dark:bg-emerald-950/30 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-slate-600 dark:text-emerald-100/75">
                  {lang === "bn" ? "তাৎক্ষণিক বকেয়া" : "Immediate Liabilities"}
                </span>
                <input
                  type="number"
                  min="0"
                  placeholder="0"
                  value={liabilities}
                  onChange={(e) => setLiabilities(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-900/15 dark:border-emerald-400/20 bg-emerald-50/30 dark:bg-emerald-950/30 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-slate-600 dark:text-emerald-100/75">
                  {lang === "bn" ? "নিসাব সীমা (বর্তমান বাজারদর)" : "Nisab Threshold (Editable)"}
                </span>
                <input
                  type="number"
                  min="0"
                  value={nisabThreshold}
                  onChange={(e) => setNisabThreshold(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-amber-500/30 bg-amber-500/5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Summary Card */}
        <div className="rounded-3xl bg-gradient-to-br from-emerald-800 to-emerald-950 text-white p-6 shadow-xl flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="text-xs uppercase tracking-wider text-amber-300 font-semibold">
              {lang === "bn" ? "যাকাতের হিসাব (২.৫%)" : "Zakat Summary (2.5%)"}
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-2 border-b border-white/10">
                <span className="text-emerald-100/80">
                  {lang === "bn" ? "মোট সম্পদ" : "Total Assets"}
                </span>
                <span className="font-semibold">{totalAssets.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/10">
                <span className="text-emerald-100/80">
                  {lang === "bn" ? "মোট দায়/ঋণ" : "Total Deductions"}
                </span>
                <span className="font-semibold">- {totalDeductions.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/10">
                <span className="text-emerald-100/80">
                  {lang === "bn" ? "নীট যাকাতযোগ্য সম্পদ" : "Total Zakatable Wealth"}
                </span>
                <span className="font-bold">{netZakatable.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/10">
                <span className="text-emerald-100/80">
                  {lang === "bn" ? "নিসাব পরিমাণ" : "Nisab"}
                </span>
                <span className="font-semibold">{nisab.toLocaleString()}</span>
              </div>
            </div>

            <div className="pt-2">
              <div className="text-xs text-emerald-100/75 mb-1">
                {lang === "bn" ? "আনুমানিক প্রদেয় যাকাত (২.৫%)" : "Estimated Zakat (2.5%)"}
              </div>
              <div className="text-3xl sm:text-4xl font-bold text-amber-300">
                {estimatedZakat.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </div>
              <p className="text-xs text-emerald-100/80 mt-2">
                {eligible
                  ? lang === "bn"
                    ? "আপনার সম্পদ নিসাব পরিমাণ পূর্ণ করেছে (যদি এক চান্দ্র বছর অতিক্রান্ত হয়)।"
                    : "Your net wealth meets the Nisab threshold (subject to 1 lunar year / Hawl)."
                  : lang === "bn"
                  ? "আপনার নীট সম্পদ নির্ধারিত নিসাব সীমার নিচে রয়েছে।"
                  : "Your net wealth is below the entered Nisab threshold."}
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-black/25 border border-amber-300/20 text-xs text-emerald-50/90 flex gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
            <p>
              {lang === "bn"
                ? "এই ক্যালকুলেটরটি শিক্ষামূলক উদ্দেশ্যে একটি আনুমানিক হিসাব প্রদান করে। ব্যক্তিগত যাকাত ফরজ হওয়ার সঠিক মাসআলার জন্য একজন যোগ্য আলেমের পরামর্শ নিন।"
                : "This calculator provides an estimate for educational purposes. For personal Zakat obligations, consult a qualified Islamic scholar."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
