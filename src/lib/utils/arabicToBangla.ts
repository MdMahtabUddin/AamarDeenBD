/**
 * Converts diacritized Arabic Quranic text (Uthmani / Imlaei) into readable Bangla pronunciation.
 * Note: Phonetic transliteration is an aid for learners; listening to authentic audio & learning Tajweed is recommended.
 */

const CONSONANTS: Record<string, string> = {
  "ا": "আ",
  "أ": "আ",
  "إ": "ই",
  "آ": "আ",
  "ٱ": "",
  "ب": "ব",
  "ت": "ত",
  "ث": "ছ",
  "ج": "জ",
  "ح": "হ",
  "خ": "খ",
  "د": "দ",
  "ذ": "য",
  "ر": "র",
  "ز": "য",
  "س": "স",
  "ش": "শ",
  "ص": "স",
  "ض": "দ",
  "ط": "ত",
  "ظ": "য",
  "ع": "আ",
  "غ": "গ",
  "ف": "ফ",
  "ق": "ক",
  "ك": "ক",
  "ل": "ল",
  "م": "ম",
  "ن": "ন",
  "ه": "হ",
  "ة": "হ",
  "و": "ও",
  "ي": "ইয়",
  "ى": "আ",
  "ء": "আ",
  "ئ": "ই",
  "ؤ": "উ",
};

const FATHA = "\u064E";
const DAMMA = "\u064F";
const KASRA = "\u0650";
const FATHATAN = "\u064B";
const DAMMATAN = "\u064C";
const KASRATAN = "\u064D";
const SHADDA = "\u0651";
const SUKUN = "\u0652";
const SUPERSCRIPT_ALEF = "\u0670";
const MADDAH = "\u0653";

const SKIP_MARKS = new Set([
  "\u06D6", "\u06D7", "\u06D8", "\u06D9", "\u06DA", "\u06DB", "\u06DC",
  "\u06DF", "\u06E0", "\u06E1", "\u06E2", "\u06E3", "\u06E4", "\u06E5",
  "\u06E6", "\u06E7", "\u06E8", "\u06EA", "\u06EB", "\u06EC", "\u06ED",
  "\u0640", // tatweel
]);

function isDiacritic(ch: string): boolean {
  return (
    ch === FATHA ||
    ch === DAMMA ||
    ch === KASRA ||
    ch === FATHATAN ||
    ch === DAMMATAN ||
    ch === KASRATAN ||
    ch === SHADDA ||
    ch === SUKUN ||
    ch === SUPERSCRIPT_ALEF ||
    ch === MADDAH ||
    SKIP_MARKS.has(ch)
  );
}

function convertWord(word: string): string {
  const chars = Array.from(word);
  let out = "";
  let i = 0;

  // Handle common "ال" prefix cleanly
  if (word.startsWith("ٱلْ") || word.startsWith("الْ") || word.startsWith("ال")) {
    // Let general loop handle with slight cleanup at end
  }

  while (i < chars.length) {
    const ch = chars[i];
    if (SKIP_MARKS.has(ch) || isDiacritic(ch)) {
      i++;
      continue;
    }

    const base = CONSONANTS[ch];
    if (base === undefined) {
      out += ch;
      i++;
      continue;
    }

    // Collect diacritics attached to this consonant
    let j = i + 1;
    let hasShadda = false;
    let vowel = "";
    let hasSukun = false;
    let hasMadd = false;

    while (j < chars.length && isDiacritic(chars[j])) {
      const d = chars[j];
      if (d === SHADDA) hasShadda = true;
      else if (d === FATHA) vowel = "া";
      else if (d === KASRA) vowel = "ি";
      else if (d === DAMMA) vowel = "ু";
      else if (d === FATHATAN) vowel = "ান";
      else if (d === KASRATAN) vowel = "িন";
      else if (d === DAMMATAN) vowel = "ুন";
      else if (d === SUKUN) hasSukun = true;
      else if (d === SUPERSCRIPT_ALEF || d === MADDAH) hasMadd = true;
      j++;
    }

    // Long vowel Alif after Fatha
    if (ch === "ا" && out.endsWith("া")) {
      i = j;
      continue;
    }

    // Long vowel Ya after Kasra
    if (ch === "ي" && !vowel && (hasSukun || j >= chars.length || !isDiacritic(chars[j]))) {
      if (out.endsWith("ি")) {
        out = out.slice(0, -1) + "ী";
        i = j;
        continue;
      }
    }

    // Long vowel Waw after Damma
    if (ch === "و" && !vowel && (hasSukun || j >= chars.length)) {
      if (out.endsWith("ু")) {
        out = out.slice(0, -1) + "ূ";
        i = j;
        continue;
      }
    }

    // Special starting Alif/Hamza handling
    if ((ch === "ا" || ch === "أ" || ch === "إ" || ch === "ٱ") && vowel) {
      const startMap: Record<string, string> = {
        "া": "আ",
        "ি": "ই",
        "ু": "উ",
        "ান": "আন",
        "িন": "ইন",
        "ুন": "উন",
      };
      out += startMap[vowel] || base;
      i = j;
      continue;
    }

    if (ch === "ٱ" && !vowel) {
      i = j;
      continue;
    }

    let piece = base;
    if (hasShadda && base && base !== "আ" && base !== "ই") {
      piece = base + base;
    }

    if (vowel === "া" && (ch === "ع" || ch === "ا" || ch === "أ")) {
      piece = hasMadd ? "আ—" : "আ";
    } else if (vowel) {
      piece += vowel;
    }

    out += piece;
    i = j;
  }

  return out;
}

export function arabicToBanglaPronunciation(arabic: string): string {
  if (!arabic) return "";
  return arabic
    .trim()
    .split(/\s+/)
    .map(convertWord)
    .filter(Boolean)
    .join(" ");
}
