/**
 * Quranic Arabic-to-Bangla pronunciation (uccharon) converter.
 * Handles Uthmani script marks (superscript alif, wasla, shadda, sukun,
 * tanwin, maddah), shamsiyyah/qamariyyah articles, the word Allah,
 * diphthongs (ai/aw), and ayn/hamza so pesh-zobor-zer are read correctly.
 */

const CONSONANTS: Record<string, string> = {
  "ا": "আ", "أ": "আ", "إ": "ই", "آ": "আ-", "ٱ": "",
  "ب": "ব", "ت": "ত", "ث": "ছ", "ج": "জ", "ح": "হ", "خ": "খ",
  "د": "দ", "ذ": "য", "ر": "র", "ز": "য", "س": "স", "ش": "শ",
  "ص": "স", "ض": "দ্ব", "ط": "ত্ব", "ظ": "য্ব", "ع": "আ", "غ": "গ",
  "ف": "ফ", "ق": "ক্ব", "ك": "ক", "ل": "ল", "م": "ম", "ن": "ন",
  "ه": "হ", "ة": "হ", "و": "ও", "ي": "ইয়", "ى": "আ",
  "ء": "", "ئ": "ই", "ؤ": "উ",
};

const SHAMSIYYAH = new Set(["ت","ث","د","ذ","ر","ز","س","ش","ص","ض","ط","ظ","ل","ن"]);

const FATHA = "\u064E", DAMMA = "\u064F", KASRA = "\u0650";
const FATHATAN = "\u064B", DAMMATAN = "\u064C", KASRATAN = "\u064D";
const SHADDA = "\u0651", SUKUN = "\u0652";
const SUPERSCRIPT_ALEF = "\u0670", MADDAH = "\u0653";
const VIRAMA = "\u09CD";

const SKIP_MARKS = new Set([
  "\u06D6","\u06D7","\u06D8","\u06D9","\u06DA","\u06DB","\u06DC",
  "\u06DF","\u06E0","\u06E1","\u06E2","\u06E3","\u06E4","\u06E5",
  "\u06E6","\u06E7","\u06E8","\u06EA","\u06EB","\u06EC","\u06ED","\u0640",
]);

function isDiacritic(ch: string): boolean {
  return [FATHA,DAMMA,KASRA,FATHATAN,DAMMATAN,KASRATAN,SHADDA,SUKUN,
    SUPERSCRIPT_ALEF,MADDAH].includes(ch) || SKIP_MARKS.has(ch);
}

function stripMarks(s: string): string {
  return Array.from(s).filter((c) => !isDiacritic(c)).join("");
}

interface Letter { ch: string; vowel: string; shadda: boolean; sukun: boolean; madd: boolean; }

function parseLetters(word: string): Letter[] {
  const chars = Array.from(word);
  const letters: Letter[] = [];
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (isDiacritic(ch)) continue;
    const letter: Letter = { ch, vowel: "", shadda: false, sukun: false, madd: false };
    let j = i + 1;
    while (j < chars.length && isDiacritic(chars[j])) {
      const d = chars[j];
      if (d === SHADDA) letter.shadda = true;
      else if (d === FATHA) letter.vowel = "া";
      else if (d === KASRA) letter.vowel = "ি";
      else if (d === DAMMA) letter.vowel = "ু";
      else if (d === FATHATAN) letter.vowel = "ান";
      else if (d === KASRATAN) letter.vowel = "িন";
      else if (d === DAMMATAN) letter.vowel = "ুন";
      else if (d === SUKUN) letter.sukun = true;
      else if (d === SUPERSCRIPT_ALEF || d === MADDAH) letter.madd = true;
      j++;
    }
    letters.push(letter);
    i = j - 1;
  }
  return letters;
}

function convertWord(word: string): string {
  const plain = stripMarks(word);
  if (plain === "ٱلله" || plain === "الله") {
    return word.includes(KASRA) && word.endsWith("هِ") ? "আল্লা-হি" : "আল্লা-হু";
  }
  if (plain === "لله") return "লিল্লা-হি";
  if (plain === "بالله" || plain === "بٱلله") return "বিল্লা-হি";
  if (plain === "والله" || plain === "وٱلله") return "ওয়াল্লা-হু";
  if (plain === "ٱلذى" || plain === "الذى") return "আল্লাযী";
  if (plain === "ٱلتى" || plain === "التى") return "আল্লাতী";

  const letters = parseLetters(word);
  let out = "";
  let start = 0;

  // Definite article ٱل / ال
  if (letters.length > 2 && (letters[0].ch === "ٱ" || letters[0].ch === "ا") && letters[1].ch === "ل") {
    const next = letters[2];
    if (SHAMSIYYAH.has(next.ch)) {
      out += "আ" + (CONSONANTS[next.ch] || "") + "-";
      next.shadda = false; // assimilation already shown by the hyphen form
    } else {
      out += "আল";
      if (!next.vowel && !next.sukun) out += "-";
    }
    start = 2;
  } else if (letters.length > 1 && letters[0].ch === "ٱ" && !letters[0].vowel) {
    // Wasla alif at word start: read i (or u when the 3rd letter has damma)
    out += letters[2]?.vowel === "ু" ? "উ" : "ই";
    start = 1;
  }

  for (let i = start; i < letters.length; i++) {
    const { ch, vowel, shadda, sukun, madd } = letters[i];
    const base = CONSONANTS[ch];
    if (base === undefined) { out += ch; continue; }
    const prevVowel = i > start ? letters[i - 1].vowel : "";
    const isLast = i === letters.length - 1;

    // Long-vowel / diphthong carriers
    if (ch === "ا" && prevVowel === "া") { out += "-"; continue; }
    if (ch === "ا" && vowel === "া" && i > start && !prevVowel) {
      // laa / illaa written with fatha on the alif
      out += (shadda ? VIRAMA + (CONSONANTS[letters[i - 1].ch] || "") : "") + "া-";
      continue;
    }
    if (ch === "ا" && !vowel) {
      if (prevVowel === "া") out += "-";
      else if (prevVowel === "ান") { /* silent alif after fathatan */ }
      else if (!out) out += "আ";
      continue;
    }
    if (ch === "ى" && !vowel) {
      if (sukun && prevVowel === "া") out += "ই"; // diphthong ai (shai-in)
      else if (prevVowel === "ি") out = out.slice(0, -1) + "ী";
      else if (prevVowel !== "া") out += "আ";
      continue;
    }
    if (ch === "ي" && !vowel && !shadda) {
      if (prevVowel === "ি") { out = out.endsWith("ই") ? out.slice(0, -1) + "ঈ" : out.slice(0, -1) + "ী"; continue; }
      if (prevVowel === "া") { out += "ই"; continue; } // diphthong ai
      out += "ইয়";
      continue;
    }
    if (ch === "و" && !vowel && !shadda) {
      if (prevVowel === "ু") { if (!out.endsWith("উ")) out = out.slice(0, -1) + "ূ"; continue; }
      if (prevVowel === "া") { out += "ও"; continue; } // diphthong aw
      out += "ও";
      continue;
    }

    // Ayn / hamza: with a vowel it reads as that vowel; with sukun as '
    if ((ch === "ع" || ch === "ء") && i > start) {
      if (sukun || !vowel) { out += "'"; continue; }
      const vMap: Record<string, string> = { "া": "আ", "ি": "ই", "ু": "উ", "ান": "আন", "িন": "ইন", "ুন": "উন" };
      out += vMap[vowel] || "";
      if (madd && vowel === "া") out += "-";
      continue;
    }

    // Waw / Ya with a vowel
    if (ch === "و" && vowel) {
      const wMap: Record<string, string> = { "া": "ওয়া", "ি": "উই", "ু": "উ", "ান": "ওয়ান", "িন": "উইন", "ুন": "উন" };
      out += (shadda ? "ওয়্" : "") + (wMap[vowel] || "ও");
      continue;
    }
    if (ch === "ي" && vowel) {
      const yMap: Record<string, string> = { "া": "ইয়া", "ি": "ই", "ু": "ইয়ু", "ান": "ইয়ান", "িন": "ইন", "ুন": "ইয়ুন" };
      out += shadda ? "ইয়্য" + vowel : (yMap[vowel] || "ইয়");
      if (madd && vowel === "া") out += "-";
      continue;
    }

    // Hamza/alif/ayn with vowel reads as the vowel letter itself
    if ((ch === "ا" || ch === "أ" || ch === "إ" || ch === "ٱ" || ch === "ع") && vowel && !shadda) {
      const sMap: Record<string, string> = { "া": "আ", "ি": "ই", "ু": "উ", "ান": "আন", "িন": "ইন", "ুন": "উন" };
      out += sMap[vowel] || base;
      if (madd && vowel === "া") out += "-";
      continue;
    }
    if (ch === "ٱ" && !vowel) continue;

    let piece = base;
    if (shadda && base && base !== "আ" && base !== "ই") {
      piece = base + VIRAMA + base;
    }
    if (vowel) {
      piece += vowel;
      if (madd && vowel === "া") piece += "-";
    }
    void sukun; void isLast;
    out += piece;
  }
  return out;
}

export function arabicToBanglaPronunciation(arabic: string): string {
  if (!arabic) return "";
  return arabic.replace(/[\uFD3E\uFD3F]/g, " ").trim().split(/\s+/).filter(Boolean)
    .map((w) => convertWord(w)).filter(Boolean).join(" ");
}
