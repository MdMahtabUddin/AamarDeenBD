/**
 * Arabic Recitation Normalizer & Similarity Evaluator
 * Properly bridges Quranic Uthmani script (with dagger Alif ٰ, Alif Wasla ٱ, Hamza variants)
 * and standard Arabic Speech-to-Text output (e.g. Chrome/Edge ar-SA).
 */

export function normalizeArabic(text: string): string {
  return text
    // Convert dagger/superscript Alif (\u0670) to regular Alif so مَٰلِكِ matches مالك and ٱلرَّحْمَٰنِ matches الرحمان
    .replace(/\u0670/g, "ا")
    // Strip standard tashkeel & Quranic pause marks
    .replace(/[\u064B-\u065F\u06D6-\u06ED\u0640]/g, "")
    .replace(/[أإآٱء]/g, "ا")
    .replace(/[ؤ]/g, "و")
    .replace(/[ئى]/g, "ي")
    .replace(/ة/g, "ه")
    // Remove extra spaces/non-Arabic punctuation
    .replace(/[^\u0621-\u064A\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Strips medial silent/optional Alif so Uthmani defective spellings (e.g. الرحمن vs الرحمان, ملك vs مالك)
 * compare accurately against Speech-to-Text output without losing word identity.
 */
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

export interface RecitationResult {
  passed: boolean;
  score: number; // 0 to 100
  spokenRaw: string;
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
      spokenRaw: spokenArabic.trim(),
      spokenNormalized: spokenNorm,
      targetNormalized: targetNorm,
      wordResults: targetNorm.split(" ").filter(Boolean).map((w) => ({ word: w, matched: false })),
    };
  }

  const targetWords = targetNorm.split(" ").filter(Boolean);
  const spokenWords = spokenNorm.split(" ").filter(Boolean);

  // Also check concatenated spoken string in case STT joined two short words (e.g. بسم الله -> بسمالله)
  const spokenJoined = spokenWords.join("");

  const wordResults = targetWords.map((tw) => {
    const twSkel = consonantSkeleton(tw);
    const matched =
      spokenWords.some((sw) => {
        if (sw === tw || consonantSkeleton(sw) === twSkel) return true;
        const dist = levenshtein(consonantSkeleton(sw), twSkel);
        const maxLen = Math.max(sw.length, twSkel.length);
        return maxLen > 0 && dist / maxLen <= 0.34;
      }) || spokenJoined.includes(twSkel);

    return { word: tw, matched };
  });

  const matchedCount = wordResults.filter((w) => w.matched).length;
  const wordScore = targetWords.length > 0 ? (matchedCount / targetWords.length) * 100 : 0;

  const skelSpoken = spokenWords.map(consonantSkeleton).join(" ");
  const skelTarget = targetWords.map(consonantSkeleton).join(" ");
  const charDist = levenshtein(skelSpoken, skelTarget);
  const maxChar = Math.max(skelSpoken.length, skelTarget.length);
  const charScore = maxChar > 0 ? Math.max(0, (1 - charDist / maxChar) * 100) : 0;

  const score = Math.round(wordScore * 0.7 + charScore * 0.3);
  const passed = score >= 65;

  return {
    passed,
    score,
    spokenRaw: spokenArabic.trim(),
    spokenNormalized: spokenNorm,
    targetNormalized: targetNorm,
    wordResults,
  };
}
