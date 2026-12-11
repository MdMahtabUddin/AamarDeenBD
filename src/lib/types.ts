export type Language = "bn" | "en";

export interface LocationConfig {
  name: string;
  nameBn: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
  timezone?: string;
}

export type CalculationMethodKey =
  | "Karachi"
  | "MuslimWorldLeague"
  | "UmmAlQura"
  | "NorthAmerica"
  | "Egyptian"
  | "Singapore";

export type MadhabKey = "Hanafi" | "Shafi";
export type HighLatitudeKey = "MiddleOfTheNight" | "SeventhOfTheNight" | "TwilightAngle";

export interface PrayerSettings {
  method: CalculationMethodKey;
  madhab: MadhabKey;
  highLatitude: HighLatitudeKey;
  notificationsEnabled: boolean;
  notifyBeforeMinutes: number;
}

export interface UserSession {
  id: number;
  email: string;
  name: string;
  role: "USER" | "ADMIN";
}

export interface SurahMeta {
  number: number;
  slug: string;
  nameArabic: string;
  nameEnglish: string;
  nameBangla: string;
  meaningEn: string;
  meaningBn: string;
  ayahCount: number;
  revelationType: "Meccan" | "Madinan";
}

export interface AyahItem {
  numberInSurah: number;
  globalNumber: number;
  arabic: string;
  bangla: string;
  banglaPronunciation?: string;
  transliterationEn?: string;
  english: string;
  tafsirBn?: string;
  tafsirEn?: string;
  audioUrl?: string;
}

export interface DuaItem {
  id: string;
  slug: string;
  category: string;
  categoryBn: string;
  titleEn: string;
  titleBn: string;
  arabic: string;
  transliterationBn: string;
  meaningBn: string;
  meaningEn: string;
  reference: string;
  whenToReadBn: string;
  whenToReadEn: string;
  benefitsBn?: string;
  benefitsEn?: string;
}

export interface HadithItem {
  id: string;
  category: string;
  categoryBn: string;
  arabic: string;
  bangla: string;
  english: string;
  collection: string;
  collectionBn: string;
  book: string;
  hadithNumber: string;
  grade: "Sahih" | "Hasan" | "Da'if" | "Agreed Upon";
  gradeNote?: string;
}

export interface KnowledgeArticle {
  id: string;
  slug: string;
  questionBn: string;
  questionEn: string;
  shortAnswerBn: string;
  shortAnswerEn: string;
  detailedExplanationBn: string;
  detailedExplanationEn: string;
  quranReferences: string[];
  hadithReferences: string[];
  scholarReferences: string[];
  madhhabNotesBn?: string;
  madhhabNotesEn?: string;
  faqs?: { questionBn: string; answerBn: string }[];
  relatedSlugs: string[];
  category: string;
}

export interface MosqueItem {
  id: string;
  name: string;
  distanceKm: number;
  address: string;
  lat: number;
  lng: number;
  jummahTime?: string;
  prayerInfo?: string;
  womenPrayer?: boolean;
  womenNoteBn?: string;
  womenNoteEn?: string;
  source?: "openstreetmap" | "verified-directory";
}
