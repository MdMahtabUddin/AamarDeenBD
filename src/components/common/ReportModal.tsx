"use client";

import React, { useState } from "react";
import { X, CheckCircle2, Flag } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";

export function ReportModal() {
  const { reportContext, closeReportModal, lang, t } = useApp();
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  if (!reportContext) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!details.trim()) return;
    setSubmitting(true);
    try {
      await fetch("/api/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ context: reportContext, details }),
      });
      setSubmitted(true);
      setDetails("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/15 dark:border-emerald-400/15 p-6 shadow-2xl animate-fade-up">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 font-bold text-emerald-950 dark:text-emerald-50">
            <Flag className="w-4 h-4 text-amber-600" />
            <span>{t.common.reportIncorrect}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              closeReportModal();
            }}
            className="p-1.5 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-950"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-6 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
            <p className="text-sm font-medium">
              {lang === "bn"
                ? "জাযাকাল্লাহু খাইরান! আপনার রিপোর্টটি পর্যালোচনার জন্য সংরক্ষিত হয়েছে।"
                : "JazakAllahu Khayran! Your report has been recorded for scholarly review."}
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                closeReportModal();
              }}
              className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-medium"
            >
              {t.common.close}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="text-xs px-3 py-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300">
              {lang === "bn" ? "বিষয়:" : "Context:"} {reportContext}
            </div>
            <textarea
              required
              rows={4}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder={
                lang === "bn"
                  ? "কোথায় ভুল রয়েছে তা সংক্ষেপে লিখুন (যেমন: অনুবাদ, রেফারেন্স, বা নামাজের সময়)..."
                  : "Describe the inaccuracy (translation, reference, grading, or timing)..."
              }
              className="w-full rounded-xl border border-emerald-900/15 dark:border-emerald-400/20 bg-transparent p-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={closeReportModal}
                className="px-4 py-2 rounded-xl border border-emerald-900/15 text-sm"
              >
                {t.common.close}
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-medium disabled:opacity-50"
              >
                {submitting ? t.common.loading : lang === "bn" ? "জমা দিন" : "Submit Report"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
