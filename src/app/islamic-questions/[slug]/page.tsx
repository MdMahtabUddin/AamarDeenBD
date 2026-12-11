import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, Scale } from "lucide-react";
import { KNOWLEDGE_ARTICLES } from "@/lib/services/knowledge";
import { pageMetadata, breadcrumbJsonLd, HOME_CRUMB, SITE_URL } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = KNOWLEDGE_ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };

  return pageMetadata({
    title: article.questionBn,
    description:
      article.shortAnswerBn.length > 175
        ? `${article.shortAnswerBn.slice(0, 172).trimEnd()}…`
        : `${article.shortAnswerBn} ${article.questionEn}`,
    path: `/islamic-questions/${article.slug}`,
    keywords: [article.questionBn, article.category, "ইসলামিক প্রশ্নোত্তর", "মাসআলা"],
    type: "article",
  });
}

export default async function KnowledgeArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = KNOWLEDGE_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = KNOWLEDGE_ARTICLES.filter((a) => article.relatedSlugs.includes(a.slug));

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: article.questionBn,
        acceptedAnswer: {
          "@type": "Answer",
          text: `${article.shortAnswerBn} ${article.detailedExplanationBn.replace(/^##\s*/gm, "").replace(/^- /gm, "")}`,
        },
      },
      ...(article.faqs ?? []).map((f) => ({
        "@type": "Question",
        name: f.questionBn,
        acceptedAnswer: { "@type": "Answer", text: f.answerBn },
      })),
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.questionBn,
    alternativeHeadline: article.questionEn,
    description: article.shortAnswerBn,
    inLanguage: "bn-BD",
    articleSection: article.category,
    mainEntityOfPage: `${SITE_URL}/islamic-questions/${article.slug}`,
    author: { "@type": "Organization", name: "AmarDeen (আমার দ্বীন)", url: `${SITE_URL}/` },
    publisher: {
      "@type": "Organization",
      name: "AmarDeen (আমার দ্বীন)",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/icon-512.png` },
    },
  };

  return (
    <article className="max-w-3xl mx-auto space-y-6 animate-fade-up">
      <JsonLd data={faqSchema} />
      <JsonLd data={articleSchema} />
      <JsonLd
        data={breadcrumbJsonLd([
          HOME_CRUMB,
          { name: "ইসলামিক প্রশ্নোত্তর", path: "/islamic-questions" },
          { name: article.questionBn, path: `/islamic-questions/${article.slug}` },
        ])}
      />

      <Link
        href="/islamic-questions"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 dark:text-emerald-400 hover:underline"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>All Questions / সকল প্রশ্ন</span>
      </Link>

      <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-6 sm:p-8 shadow-xs space-y-6">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-semibold mb-3">
            {article.category}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-emerald-950 dark:text-emerald-50">
            {article.questionBn}
          </h1>
          <p className="text-sm text-slate-500 dark:text-emerald-100/60 mt-1">
            {article.questionEn}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-900/10 space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
            সংক্ষিপ্ত উত্তর / Short Answer
          </div>
          <p className="text-sm sm:text-base font-medium leading-relaxed">
            {article.shortAnswerBn}
          </p>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-emerald-100/70 leading-relaxed">
            {article.shortAnswerEn}
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="font-bold text-lg">বিস্তারিত আলোচনা / Detailed Explanation</h2>
          {article.detailedExplanationBn.split(/\n\n+/).map((block, i) => {
            const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
            if (lines.length === 1 && lines[0].startsWith("## ")) {
              return (
                <h3 key={i} className="font-bold text-base pt-2">
                  {lines[0].slice(3)}
                </h3>
              );
            }
            if (lines.length > 0 && lines.every((l) => l.startsWith("- "))) {
              return (
                <ul key={i} className="list-disc pl-5 space-y-1.5 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-emerald-100/85">
                  {lines.map((l, j) => (
                    <li key={j}>{l.slice(2)}</li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={i} className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-emerald-100/85">
                {lines.join(" ")}
              </p>
            );
          })}
          <p className="text-sm leading-relaxed text-slate-500 dark:text-emerald-100/65">
            {article.detailedExplanationEn}
          </p>
        </div>

        {article.faqs && article.faqs.length > 0 && (
          <div className="space-y-3">
            <h2 className="font-bold text-lg">সাধারণ প্রশ্নোত্তর</h2>
            {article.faqs.map((f) => (
              <div key={f.questionBn} className="space-y-1">
                <h3 className="font-semibold text-sm sm:text-base">{f.questionBn}</h3>
                <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-emerald-100/85">
                  {f.answerBn}
                </p>
              </div>
            ))}
          </div>
        )}

        {(article.madhhabNotesBn || article.madhhabNotesEn) && (
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 space-y-2">
            <div className="flex items-center gap-2 font-bold text-sm text-amber-800 dark:text-amber-300">
              <Scale className="w-4 h-4" />
              <span>মাযহাবগত দৃষ্টিভঙ্গি / Scholarly & Madhhab Differences</span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed">{article.madhhabNotesBn}</p>
            <p className="text-xs text-slate-600 dark:text-emerald-100/70 leading-relaxed">
              {article.madhhabNotesEn}
            </p>
          </div>
        )}

        <div className="pt-4 border-t border-emerald-900/10 dark:border-emerald-400/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <div className="font-bold text-emerald-800 dark:text-emerald-300 mb-1 flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" /> Quran
            </div>
            <ul className="space-y-1 text-slate-600 dark:text-emerald-100/70">
              {article.quranReferences.map((r) => (
                <li key={r}>• {r}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="font-bold text-emerald-800 dark:text-emerald-300 mb-1">Hadith</div>
            <ul className="space-y-1 text-slate-600 dark:text-emerald-100/70">
              {article.hadithReferences.map((r) => (
                <li key={r}>• {r}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="font-bold text-emerald-800 dark:text-emerald-300 mb-1">Sources</div>
            <ul className="space-y-1 text-slate-600 dark:text-emerald-100/70">
              {article.scholarReferences.map((r) => (
                <li key={r}>• {r}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-bold text-base">সম্পর্কিত প্রশ্ন / Related Questions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {related.map((r) => (
              <Link
                key={r.id}
                href={`/islamic-questions/${r.slug}`}
                className="p-4 rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 hover:border-emerald-600/30 text-sm font-semibold"
              >
                {r.questionBn}
              </Link>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
