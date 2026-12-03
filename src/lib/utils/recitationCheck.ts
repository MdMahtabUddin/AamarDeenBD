/**
 * Arabic Recitation Normalizer & Similarity Evaluator
 * Compares spoken Arabic transcript from Web Speech API against the target Ayah text.
 */

export function normalizeArabic(text: string): string {
  return text
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, "") // strip tashkeel & Quranic stop marks
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/[^\u0621-\u064A\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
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

export interface RecitationResult {
  passed: boolean;
  score: number; // 0 to 100
  spokenNormalized: string;
  targetNormalized: string;
  wordResults: { word: string; matched: boolean }[];
}

export function evaluateRecitation(
  spokenArabic: string,
  targetArabic: string
): RecitationResult {
  const spokenNorm = normalizeArabic(spokenArabic);
  const targetNorm = normalizeArabic(targetArabic);

  if (!spokenNorm || !targetNorm) {
    return {
      passed: false,
      score: 0,
      spokenNormalized: spokenNorm,
      targetNormalized: targetNorm,
      wordResults: targetNorm.split(" ").map((w) => ({ word: w, matched: false })),
    };
  }

  const targetWords = targetNorm.split(" ").filter(Boolean);
  const spokenWords = spokenNorm.split(" ").filter(Boolean);

  const wordResults = targetWords.map((tw) => {
    const matched = spokenWords.some((sw) => {
      if (sw === tw) return true;
      const dist = levenshtein(sw, tw);
      const maxLen = Math.max(sw.length, tw.length);
      return maxLen > 0 && dist / maxLen <= 0.34;
    });
    return { word: tw, matched };
  });

  const matchedCount = wordResults.filter((w) => w.matched).length;
  const wordScore = targetWords.length > 0 ? (matchedCount / targetWords.length) * 100 : 0;

  const charDist = levenshtein(spokenNorm, targetNorm);
  const maxChar = Math.max(spokenNorm.length, targetNorm.length);
  const charScore = maxChar > 0 ? Math.max(0, (1 - charDist / maxChar) * 100) : 0;

  const score = Math.round(wordScore * 0.65 + charScore * 0.35);
  const passed = score >= 65;

  return {
    passed,
    score,
    spokenNormalized: spokenNorm,
    targetNormalized: targetNorm,
    wordResults,
  };
}
