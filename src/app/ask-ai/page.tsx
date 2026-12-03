"use client";

import React, { useState } from "react";
import { Sparkles, Send, AlertTriangle, BookOpen } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";

interface AiResponse {
  answer: string;
  madhhabNote?: string | null;
  references: string[];
  disclaimer: string;
}

export default function AskAiPage() {
  const { lang, t } = useApp();
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AiResponse | null>(null);

  const sampleQuestions =
    lang === "bn"
      ? [
          "সফরে নামাজ কিভাবে পড়ব?",
          "ঘুমানোর আগে কোন দোয়া পড়ব?",
          "যাকাত কাদের দেওয়া যায়?",
        ]
      : [
          "How to pray Salah while traveling?",
          "Which Dua should I read before sleeping?",
          "Who is eligible to receive Zakat?",
        ];

  const ask = async (qText: string) => {
    if (!qText.trim()) return;
    setQuestion(qText);
    setLoading(true);
    try {
      const res = await fetch("/api/ask-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: qText, lang }),
      });
      if (res.ok) {
        setResult(await res.json());
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-up">
      <div className="space-y-1">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
          <Sparkles className="w-4 h-4" />
          <span>{t.nav.askAi}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-emerald-950 dark:text-emerald-50">
          {lang === "bn" ? "আমার দ্বীন AI সহকারী" : "Ask AmarDeen AI"}
        </h1>
        <p className="text-sm text-slate-600 dark:text-emerald-100/70">
          {lang === "bn"
            ? "যাচাইকৃত কুরআন, হাদিস ও ফিকহ তথ্যের ভিত্তিতে শিক্ষামূলক উত্তর"
            : "Source-grounded educational answers from verified Quran, Hadith, and Fiqh references"}
        </p>
      </div>

      {/* Mandatory Disclaimer */}
      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-start gap-2.5 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
        <p>
          {lang === "bn"
            ? "AI-উৎপাদিত উত্তর কেবল শিক্ষামূলক উদ্দেশ্যে প্রদান করা হয়েছে এবং এটিকে ফতোয়া হিসেবে গণ্য করা যাবে না।"
            : "AI-generated answers are for educational purposes and should not be treated as a fatwa."}
        </p>
      </div>

      {/* Sample Prompts */}
      <div className="flex flex-wrap gap-2">
        {sampleQuestions.map((sq) => (
          <button
            key={sq}
            type="button"
            onClick={() => ask(sq)}
            className="px-3.5 py-2 rounded-xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-xs font-medium transition-colors"
          >
            {sq}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(question);
        }}
        className="flex gap-2"
      >
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={
            lang === "bn"
              ? "আপনার প্রশ্ন লিখুন (যেমন: সফরে নামাজ কিভাবে পড়ব?)..."
              : "Ask a question (e.g., How to pray while traveling?)..."
          }
          className="flex-1 px-4 py-3 rounded-2xl border border-emerald-900/15 dark:border-emerald-400/20 bg-white dark:bg-[#0d1c16] text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-5 py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm flex items-center gap-2 disabled:opacity-50"
        >
          <Send className="w-4 h-4" />
          <span>{loading ? t.common.loading : lang === "bn" ? "জিজ্ঞাসা করুন" : "Ask"}</span>
        </button>
      </form>

      {/* Response */}
      {result && (
        <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-6 shadow-xs space-y-4 animate-fade-up">
          <div className="whitespace-pre-line text-sm sm:text-base leading-relaxed text-slate-800 dark:text-emerald-50">
            {result.answer}
          </div>

          {result.madhhabNote && (
            <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200">
              {result.madhhabNote}
            </div>
          )}

          {result.references.length > 0 && (
            <div className="pt-3 border-t border-emerald-900/10 space-y-1.5">
              <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" />
                <span>{lang === "bn" ? "তথ্যসূত্র:" : "Verified References:"}</span>
              </div>
              <ul className="text-xs text-slate-600 dark:text-emerald-100/75 space-y-1">
                {result.references.map((r) => (
                  <li key={r}>• {r}</li>
                ))}
              </ul>
            </div>
          )}

          <p className="text-[11px] text-slate-500 pt-2 border-t border-emerald-900/5">
            {result.disclaimer}
          </p>
        </div>
      )}
    </div>
  );
}
