import { arabicToBanglaPronunciation } from "@/lib/utils/arabicToBangla";

/**
 * Arabic Pronunciation & Makhraj Evaluator
 * Compares spoken Arabic against Quranic Uthmani text at both word and letter/Makhraj levels,
 * returning Bangla pronunciation comparison and actionable Makhraj tips.
 */

export function normalizeArabic(text: string): string {
  return text
    .replace(/\u0670/g, "ا")
    .replace(/[\u064B-\u065F\u06D6-\u06ED\u0640]/g, "")
    .replace(/[أإآٱء]/g, "ا")
    .replace(/[ؤ]/g, "و")
    .replace(/[ئى]/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[^\u0621-\u064A\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function consonantSkeleton(word: string): string {
  if (word.length <= 2) return word;
  return word[0] + word.slice(1).replace(/ا/g, "");
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[m][n];
}

// Common Arabic Makhraj confusions for learners
const MAKHRAJ_HINTS: Array<{
  targetChar: string;
  confusedWith: string[];
  tipBn: string;
  tipEn: string;
}> = [
  {
    targetChar: "ق",
    confusedWith: ["ك"],
    tipBn: "'ক্ব' (ق) জিহ্বার গোড়া ওপরের তালুতে লাগিয়ে ভারীভাবে পড়ুন ('ক' নয়)।",
    tipEn: "Pronounce Qaf (ق) deeply from the back of the tongue, not light Kaf (ك).",
  },
  {
    targetChar: "ص",
    confusedWith: ["س", "ث"],
    tipBn: "'সাদ' (ص) মোটা ও পূর্ণ মুখ ভরে উচ্চারণ করুন (পাতলা 'স' নয়)।",
    tipEn: "Pronounce Sad (ص) with heavy/full mouth elevation, distinct from Seen (س).",
  },
  {
    targetChar: "ط",
    confusedWith: ["ت"],
    tipBn: "'ত্ব' (ط) ভারী/মোটা করে উচ্চারণ করুন (হালকা 'ত' নয়)।",
    tipEn: "Pronounce Ta (ط) heavily, distinct from soft Ta (ت).",
  },
  {
    targetChar: "ض",
    confusedWith: ["د", "ز", "ظ"],
    tipBn: "'দাদ' (ض) জিহ্বার পাশ ওপরের মাড়ির দাঁতে লাগিয়ে ভারী করে পড়ুন।",
    tipEn: "Pronounce Dad (ض) using the side of the tongue against upper molars.",
  },
  {
    targetChar: "ذ",
    confusedWith: ["ز", "د"],
    tipBn: "'যাল' (ذ) জিহ্বার আগা সামনের ওপরের দাঁতের আগায় লাগিয়ে নরমভাবে পড়ুন।",
    tipEn: "Pronounce Dhal (ذ) softly with tongue tip between teeth, not buzzing Zay (ز).",
  },
  {
    targetChar: "ث",
    confusedWith: ["س", "ش"],
    tipBn: "'ছা' (ث) জিহ্বার আগা সামনের দাঁতের আগায় ছুঁইয়ে নরমভাবে পড়ুন ('স' নয়)।",
    tipEn: "Pronounce Tha (ث) softly with tongue tip at upper teeth, not Seen (س).",
  },
  {
    targetChar: "ح",
    confusedWith: ["ه", "خ"],
    tipBn: "'হা' (ح) কণ্ঠনালীর মাঝখান থেকে পরিষ্কার বাতাস ছেড়ে পড়ুন ('হ' এর মতো বুকের ভেতর থেকে নয়)।",
    tipEn: "Pronounce Ha (ح) crisply from the middle of the throat.",
  },
  {
    targetChar: "ع",
    confusedWith: ["ا", "ء"],
    tipBn: "'আইন' (ع) কণ্ঠনালীর মাঝখান থেকে চাপ দিয়ে পড়ুন (সাধারণ 'আ' নয়)।",
    tipEn: "Articulate 'Ayn (ع) from the middle throat, distinct from Alif/Hamza.",
  },
  {
    targetChar: "غ",
    confusedWith: ["خ", "ق", "گ"],
    tipBn: "'গাইন' (غ) কণ্ঠনালীর ওপরের অংশ থেকে গড়গড় ধ্বনিসহ পড়ুন।",
    tipEn: "Pronounce Ghayn (غ) from the upper throat.",
  },
];

export interface RecitationResult {
  passed: boolean;
  score: number; // 0 to 100
  spokenRaw: string;
  spokenBanglaPron: string;
  spokenNormalized: string;
  targetNormalized: string;
  wordResults: { word: string; matched: boolean; exact: boolean }[];
  makhrajTipsBn: string[];
  makhrajTipsEn: string[];
}

export function evaluateRecitation(
  spokenArabic: string,
  targetArabic: string
): RecitationResult {
  const spokenNorm = normalizeArabic(spokenArabic);
  const targetNorm = normalizeArabic(targetArabic);
  const spokenBanglaPron = arabicToBanglaPronunciation(spokenArabic);

  if (!spokenNorm || !targetNorm) {
    return {
      passed: false,
      score: 0,
      spokenRaw: spokenArabic.trim(),
      spokenBanglaPron,
      spokenNormalized: spokenNorm,
      targetNormalized: targetNorm,
      wordResults: targetNorm
        .split(" ")
        .filter(Boolean)
        .map((w) => ({ word: w, matched: false, exact: false })),
      makhrajTipsBn: [],
      makhrajTipsEn: [],
    };
  }

  const targetWords = targetNorm.split(" ").filter(Boolean);
  const spokenWords = spokenNorm.split(" ").filter(Boolean);
  const spokenJoined = spokenWords.join("");

  const tipsBn = new Set<string>();
  const tipsEn = new Set<string>();

  const wordResults = targetWords.map((tw, idx) => {
    const twSkel = consonantSkeleton(tw);

    const exactMatch = spokenWords.some(
      (sw) => sw === tw || consonantSkeleton(sw) === twSkel
    );

    let nearMatch = exactMatch;
    if (!exactMatch) {
      nearMatch =
        spokenWords.some((sw) => {
          const dist = levenshtein(consonantSkeleton(sw), twSkel);
          const maxLen = Math.max(sw.length, twSkel.length);
          return maxLen > 0 && dist / maxLen <= 0.3;
        }) || spokenJoined.includes(twSkel);
    }

    // Detect Makhraj letter differences against the closest spoken word at/near this position
    const approxSpoken = spokenWords[idx] || spokenWords.find((sw) => {
      const d = levenshtein(consonantSkeleton(sw), twSkel);
      return d <= 2;
    });

    if (approxSpoken && !exactMatch) {
      for (const hint of MAKHRAJ_HINTS) {
        if (
          tw.includes(hint.targetChar) &&
          !approxSpoken.includes(hint.targetChar) &&
          hint.confusedWith.some((c) => approxSpoken.includes(c))
        ) {
          tipsBn.add(hint.tipBn);
          tipsEn.add(hint.tipEn);
        }
      }
    }

    return { word: tw, matched: nearMatch, exact: exactMatch };
  });

  const exactCount = wordResults.filter((w) => w.exact).length;
  const nearCount = wordResults.filter((w) => w.matched).length;
  const wordScore =
    targetWords.length > 0
      ? ((exactCount * 1.0 + (nearCount - exactCount) * 0.7) / targetWords.length) * 100
      : 0;

  const charDist = levenshtein(spokenNorm, targetNorm);
  const maxChar = Math.max(spokenNorm.length, targetNorm.length);
  const exactCharScore = maxChar > 0 ? Math.max(0, (1 - charDist / maxChar) * 100) : 0;

  const skelSpoken = spokenWords.map(consonantSkeleton).join(" ");
  const skelTarget = targetWords.map(consonantSkeleton).join(" ");
  const skelDist = levenshtein(skelSpoken, skelTarget);
  const maxSkel = Math.max(skelSpoken.length, skelTarget.length);
  const skelScore = maxSkel > 0 ? Math.max(0, (1 - skelDist / maxSkel) * 100) : 0;

  const score = Math.round(wordScore * 0.6 + skelScore * 0.25 + exactCharScore * 0.15);
  const passed = score >= 70;

  return {
    passed,
    score,
    spokenRaw: spokenArabic.trim(),
    spokenBanglaPron,
    spokenNormalized: spokenNorm,
    targetNormalized: targetNorm,
    wordResults,
    makhrajTipsBn: Array.from(tipsBn),
    makhrajTipsEn: Array.from(tipsEn),
  };
}
