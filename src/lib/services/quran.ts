import { AyahItem, SurahMeta } from "@/lib/types";
import { arabicToBanglaPronunciation } from "@/lib/utils/arabicToBangla";

export const QURAN_RECITERS = [
  { id: "ar.alafasy", nameEn: "Mishary Rashid Alafasy", nameBn: "মিশারি রাশিদ আল-আফাসি" },
  { id: "ar.husary", nameEn: "Mahmoud Khalil Al-Husary", nameBn: "মাহমুদ খলিল আল-হুসারি" },
  { id: "ar.abdulbasitmurattal", nameEn: "Abdul Basit (Murattal)", nameBn: "আব্দুল বাসিত (মুরাত্তাল)" },
];

export const SURAH_LIST: SurahMeta[] = [
  { number: 1, slug: "al-fatihah", nameArabic: "الفاتحة", nameEnglish: "Al-Fatihah", nameBangla: "আল-ফাতিহা", meaningEn: "The Opener", meaningBn: "সূচনা", ayahCount: 7, revelationType: "Meccan" },
  { number: 2, slug: "al-baqarah", nameArabic: "البقرة", nameEnglish: "Al-Baqarah", nameBangla: "আল-বাকারা", meaningEn: "The Cow", meaningBn: "গাভী", ayahCount: 286, revelationType: "Madinan" },
  { number: 3, slug: "ali-imran", nameArabic: "آل عمران", nameEnglish: "Ali 'Imran", nameBangla: "আলে ইমরান", meaningEn: "Family of Imran", meaningBn: "ইমরানের পরিবার", ayahCount: 200, revelationType: "Madinan" },
  { number: 4, slug: "an-nisa", nameArabic: "النساء", nameEnglish: "An-Nisa", nameBangla: "আন-নিসা", meaningEn: "The Women", meaningBn: "নারী", ayahCount: 176, revelationType: "Madinan" },
  { number: 5, slug: "al-maidah", nameArabic: "المائدة", nameEnglish: "Al-Ma'idah", nameBangla: "আল-মায়িদাহ", meaningEn: "The Table Spread", meaningBn: "খাদ্য পরিবেশন", ayahCount: 120, revelationType: "Madinan" },
  { number: 6, slug: "al-anam", nameArabic: "الأنعام", nameEnglish: "Al-An'am", nameBangla: "আল-আনআম", meaningEn: "The Cattle", meaningBn: "গবাদি পশু", ayahCount: 165, revelationType: "Meccan" },
  { number: 7, slug: "al-araf", nameArabic: "الأعراف", nameEnglish: "Al-A'raf", nameBangla: "আল-আরাফ", meaningEn: "The Heights", meaningBn: "উঁচু স্থান", ayahCount: 206, revelationType: "Meccan" },
  { number: 8, slug: "al-anfal", nameArabic: "الأنفال", nameEnglish: "Al-Anfal", nameBangla: "আল-আনফাল", meaningEn: "The Spoils of War", meaningBn: "যুদ্ধলব্ধ সম্পদ", ayahCount: 75, revelationType: "Madinan" },
  { number: 9, slug: "at-tawbah", nameArabic: "التوبة", nameEnglish: "At-Tawbah", nameBangla: "আত-তাওবাহ", meaningEn: "The Repentance", meaningBn: "তাওবা", ayahCount: 129, revelationType: "Madinan" },
  { number: 10, slug: "yunus", nameArabic: "يونس", nameEnglish: "Yunus", nameBangla: "ইউনুস", meaningEn: "Jonah", meaningBn: "ইউনুস (আ.)", ayahCount: 109, revelationType: "Meccan" },
  { number: 11, slug: "hud", nameArabic: "هود", nameEnglish: "Hud", nameBangla: "হুদ", meaningEn: "Hud", meaningBn: "হুদ (আ.)", ayahCount: 123, revelationType: "Meccan" },
  { number: 12, slug: "yusuf", nameArabic: "يوسف", nameEnglish: "Yusuf", nameBangla: "ইউসুফ", meaningEn: "Joseph", meaningBn: "ইউসুফ (আ.)", ayahCount: 111, revelationType: "Meccan" },
  { number: 13, slug: "ar-rad", nameArabic: "الرعد", nameEnglish: "Ar-Ra'd", nameBangla: "আর-রাদ", meaningEn: "The Thunder", meaningBn: "বজ্রপাত", ayahCount: 43, revelationType: "Madinan" },
  { number: 14, slug: "ibrahim", nameArabic: "إبراهيم", nameEnglish: "Ibrahim", nameBangla: "ইবরাহীম", meaningEn: "Abraham", meaningBn: "ইবরাহীম (আ.)", ayahCount: 52, revelationType: "Meccan" },
  { number: 15, slug: "al-hijr", nameArabic: "الحجر", nameEnglish: "Al-Hijr", nameBangla: "আল-হিজর", meaningEn: "The Rocky Tract", meaningBn: "পাথুরে উপত্যকা", ayahCount: 99, revelationType: "Meccan" },
  { number: 16, slug: "an-nahl", nameArabic: "النحل", nameEnglish: "An-Nahl", nameBangla: "আন-নাহল", meaningEn: "The Bee", meaningBn: "মৌমাছি", ayahCount: 128, revelationType: "Meccan" },
  { number: 17, slug: "al-isra", nameArabic: "الإسراء", nameEnglish: "Al-Isra", nameBangla: "আল-ইসরা", meaningEn: "The Night Journey", meaningBn: "নৈশভ্রমণ", ayahCount: 111, revelationType: "Meccan" },
  { number: 18, slug: "al-kahf", nameArabic: "الكهف", nameEnglish: "Al-Kahf", nameBangla: "আল-কাহফ", meaningEn: "The Cave", meaningBn: "গুহা", ayahCount: 110, revelationType: "Meccan" },
  { number: 19, slug: "maryam", nameArabic: "مريم", nameEnglish: "Maryam", nameBangla: "মারইয়াম", meaningEn: "Mary", meaningBn: "মারইয়াম (আ.)", ayahCount: 98, revelationType: "Meccan" },
  { number: 20, slug: "taha", nameArabic: "طه", nameEnglish: "Taha", nameBangla: "ত্বা-হা", meaningEn: "Ta-Ha", meaningBn: "ত্বা-হা", ayahCount: 135, revelationType: "Meccan" },
  { number: 21, slug: "al-anbya", nameArabic: "الأنبياء", nameEnglish: "Al-Anbya", nameBangla: "আল-আম্বিয়া", meaningEn: "The Prophets", meaningBn: "নবীগণ", ayahCount: 112, revelationType: "Meccan" },
  { number: 22, slug: "al-hajj", nameArabic: "الحج", nameEnglish: "Al-Hajj", nameBangla: "আল-হাজ্জ", meaningEn: "The Pilgrimage", meaningBn: "হজ্জ", ayahCount: 78, revelationType: "Madinan" },
  { number: 23, slug: "al-muminun", nameArabic: "المؤمنون", nameEnglish: "Al-Mu'minun", nameBangla: "আল-মুমিনূন", meaningEn: "The Believers", meaningBn: "মুমিনগণ", ayahCount: 118, revelationType: "Meccan" },
  { number: 24, slug: "an-nur", nameArabic: "النور", nameEnglish: "An-Nur", nameBangla: "আন-নূর", meaningEn: "The Light", meaningBn: "আলো", ayahCount: 64, revelationType: "Madinan" },
  { number: 25, slug: "al-furqan", nameArabic: "الفرقان", nameEnglish: "Al-Furqan", nameBangla: "আল-ফুরকান", meaningEn: "The Criterion", meaningBn: "সত্য-মিথ্যার পার্থক্যকারী", ayahCount: 77, revelationType: "Meccan" },
  { number: 26, slug: "ash-shuara", nameArabic: "الشعراء", nameEnglish: "Ash-Shu'ara", nameBangla: "আশ-শুআরা", meaningEn: "The Poets", meaningBn: "কবিগণ", ayahCount: 227, revelationType: "Meccan" },
  { number: 27, slug: "an-naml", nameArabic: "النمل", nameEnglish: "An-Naml", nameBangla: "আন-নামল", meaningEn: "The Ant", meaningBn: "পিপীলিকা", ayahCount: 93, revelationType: "Meccan" },
  { number: 28, slug: "al-qasas", nameArabic: "القصص", nameEnglish: "Al-Qasas", nameBangla: "আল-কাসাস", meaningEn: "The Stories", meaningBn: "কাহিনী", ayahCount: 88, revelationType: "Meccan" },
  { number: 29, slug: "al-ankabut", nameArabic: "العنكبوت", nameEnglish: "Al-'Ankabut", nameBangla: "আল-আনকাবূত", meaningEn: "The Spider", meaningBn: "মাকড়সা", ayahCount: 69, revelationType: "Meccan" },
  { number: 30, slug: "ar-rum", nameArabic: "الروم", nameEnglish: "Ar-Rum", nameBangla: "আর-রূম", meaningEn: "The Romans", meaningBn: "রোম", ayahCount: 60, revelationType: "Meccan" },
  { number: 31, slug: "luqman", nameArabic: "لقمان", nameEnglish: "Luqman", nameBangla: "লুকমান", meaningEn: "Luqman", meaningBn: "লুকমান", ayahCount: 34, revelationType: "Meccan" },
  { number: 32, slug: "as-sajdah", nameArabic: "السجدة", nameEnglish: "As-Sajdah", nameBangla: "আস-সাজদাহ", meaningEn: "The Prostration", meaningBn: "সিজদা", ayahCount: 30, revelationType: "Meccan" },
  { number: 33, slug: "al-ahzab", nameArabic: "الأحزاب", nameEnglish: "Al-Ahzab", nameBangla: "আল-আহযাব", meaningEn: "The Combined Forces", meaningBn: "সম্মিলিত বাহিনী", ayahCount: 73, revelationType: "Madinan" },
  { number: 34, slug: "saba", nameArabic: "سبإ", nameEnglish: "Saba", nameBangla: "সাবা", meaningEn: "Sheba", meaningBn: "সাবা", ayahCount: 54, revelationType: "Meccan" },
  { number: 35, slug: "fatir", nameArabic: "فاطر", nameEnglish: "Fatir", nameBangla: "ফাতির", meaningEn: "Originator", meaningBn: "স্রষ্টা", ayahCount: 45, revelationType: "Meccan" },
  { number: 36, slug: "ya-sin", nameArabic: "يس", nameEnglish: "Ya-Sin", nameBangla: "ইয়াসীন", meaningEn: "Ya Sin", meaningBn: "ইয়াসীন", ayahCount: 83, revelationType: "Meccan" },
  { number: 37, slug: "as-saffat", nameArabic: "الصافات", nameEnglish: "As-Saffat", nameBangla: "আস-সাফফাত", meaningEn: "Those who set the Ranks", meaningBn: "সারিবদ্ধ", ayahCount: 182, revelationType: "Meccan" },
  { number: 38, slug: "sad", nameArabic: "ص", nameEnglish: "Sad", nameBangla: "সোয়াদ", meaningEn: "The Letter Sad", meaningBn: "সোয়াদ", ayahCount: 88, revelationType: "Meccan" },
  { number: 39, slug: "az-zumar", nameArabic: "الزمر", nameEnglish: "Az-Zumar", nameBangla: "আয-যুমার", meaningEn: "The Troops", meaningBn: "দলসমূহ", ayahCount: 75, revelationType: "Meccan" },
  { number: 40, slug: "ghafir", nameArabic: "غافر", nameEnglish: "Ghafir", nameBangla: "গাফির", meaningEn: "The Forgiver", meaningBn: "ক্ষমাকারী", ayahCount: 85, revelationType: "Meccan" },
  { number: 41, slug: "fussilat", nameArabic: "فصلت", nameEnglish: "Fussilat", nameBangla: "ফুসসিলাত", meaningEn: "Explained in Detail", meaningBn: "বিস্তারিত বর্ণিত", ayahCount: 54, revelationType: "Meccan" },
  { number: 42, slug: "ash-shuraa", nameArabic: "الشورى", nameEnglish: "Ash-Shuraa", nameBangla: "আশ-শূরা", meaningEn: "The Consultation", meaningBn: "পরামর্শ", ayahCount: 53, revelationType: "Meccan" },
  { number: 43, slug: "az-zukhruf", nameArabic: "الزخرف", nameEnglish: "Az-Zukhruf", nameBangla: "আয-যুখরুফ", meaningEn: "The Ornaments of Gold", meaningBn: "স্বর্ণালংকার", ayahCount: 89, revelationType: "Meccan" },
  { number: 44, slug: "ad-dukhan", nameArabic: "الدخان", nameEnglish: "Ad-Dukhan", nameBangla: "আদ-দুখান", meaningEn: "The Smoke", meaningBn: "ধোঁয়া", ayahCount: 59, revelationType: "Meccan" },
  { number: 45, slug: "al-jathiyah", nameArabic: "الجاثية", nameEnglish: "Al-Jathiyah", nameBangla: "আল-জাসিয়াহ", meaningEn: "The Crouching", meaningBn: "নতজানু", ayahCount: 37, revelationType: "Meccan" },
  { number: 46, slug: "al-ahqaf", nameArabic: "الأحقاف", nameEnglish: "Al-Ahqaf", nameBangla: "আল-আহকাফ", meaningEn: "The Wind-Curved Sandhills", meaningBn: "বালুর পাহাড়", ayahCount: 35, revelationType: "Meccan" },
  { number: 47, slug: "muhammad", nameArabic: "محمد", nameEnglish: "Muhammad", nameBangla: "মুহাম্মাদ", meaningEn: "Muhammad", meaningBn: "মুহাম্মাদ (সা.)", ayahCount: 38, revelationType: "Madinan" },
  { number: 48, slug: "al-fath", nameArabic: "الفتح", nameEnglish: "Al-Fath", nameBangla: "আল-ফাতহ", meaningEn: "The Victory", meaningBn: "বিজয়", ayahCount: 29, revelationType: "Madinan" },
  { number: 49, slug: "al-hujurat", nameArabic: "الحجرات", nameEnglish: "Al-Hujurat", nameBangla: "আল-হুজুরাত", meaningEn: "The Rooms", meaningBn: "কক্ষসমূহ", ayahCount: 18, revelationType: "Madinan" },
  { number: 50, slug: "qaf", nameArabic: "ق", nameEnglish: "Qaf", nameBangla: "ক্বাফ", meaningEn: "The Letter Qaf", meaningBn: "ক্বাফ", ayahCount: 45, revelationType: "Meccan" },
  { number: 51, slug: "adh-dhariyat", nameArabic: "الذاريات", nameEnglish: "Adh-Dhariyat", nameBangla: "আয-যারিয়াত", meaningEn: "The Winnowing Winds", meaningBn: "বিক্ষেপকারী বাতাস", ayahCount: 60, revelationType: "Meccan" },
  { number: 52, slug: "at-tur", nameArabic: "الطور", nameEnglish: "At-Tur", nameBangla: "আত-তূর", meaningEn: "The Mount", meaningBn: "তূর পর্বত", ayahCount: 49, revelationType: "Meccan" },
  { number: 53, slug: "an-najm", nameArabic: "النجم", nameEnglish: "An-Najm", nameBangla: "আন-নাজম", meaningEn: "The Star", meaningBn: "নক্ষত্র", ayahCount: 62, revelationType: "Meccan" },
  { number: 54, slug: "al-qamar", nameArabic: "القمر", nameEnglish: "Al-Qamar", nameBangla: "আল-কামার", meaningEn: "The Moon", meaningBn: "চাঁদ", ayahCount: 55, revelationType: "Meccan" },
  { number: 55, slug: "ar-rahman", nameArabic: "الرحمن", nameEnglish: "Ar-Rahman", nameBangla: "আর-রহমান", meaningEn: "The Beneficent", meaningBn: "পরম করুণাময়", ayahCount: 78, revelationType: "Madinan" },
  { number: 56, slug: "al-waqiah", nameArabic: "الواقعة", nameEnglish: "Al-Waqi'ah", nameBangla: "আল-ওয়াকিয়াহ", meaningEn: "The Inevitable", meaningBn: "অবশ্যম্ভাবী ঘটনা", ayahCount: 96, revelationType: "Meccan" },
  { number: 57, slug: "al-hadid", nameArabic: "الحديد", nameEnglish: "Al-Hadid", nameBangla: "আল-হাদীদ", meaningEn: "The Iron", meaningBn: "লোহা", ayahCount: 29, revelationType: "Madinan" },
  { number: 58, slug: "al-mujadila", nameArabic: "المجادلة", nameEnglish: "Al-Mujadila", nameBangla: "আল-মুজাদালাহ", meaningEn: "The Pleading Woman", meaningBn: "অনুযোগকারিণী", ayahCount: 22, revelationType: "Madinan" },
  { number: 59, slug: "al-hashr", nameArabic: "الحشر", nameEnglish: "Al-Hashr", nameBangla: "আল-হাশর", meaningEn: "The Exile", meaningBn: "সমাবেশ", ayahCount: 24, revelationType: "Madinan" },
  { number: 60, slug: "al-mumtahanah", nameArabic: "الممتحنة", nameEnglish: "Al-Mumtahanah", nameBangla: "আল-মুমতাহিনাহ", meaningEn: "She that is to be examined", meaningBn: "পরীক্ষিত নারী", ayahCount: 13, revelationType: "Madinan" },
  { number: 61, slug: "as-saf", nameArabic: "الصف", nameEnglish: "As-Saf", nameBangla: "আস-সাফ", meaningEn: "The Ranks", meaningBn: "সারিবদ্ধ", ayahCount: 14, revelationType: "Madinan" },
  { number: 62, slug: "al-jumuah", nameArabic: "الجمعة", nameEnglish: "Al-Jumu'ah", nameBangla: "আল-জুমুআহ", meaningEn: "The Congregation", meaningBn: "জুমুআ", ayahCount: 11, revelationType: "Madinan" },
  { number: 63, slug: "al-munafiqun", nameArabic: "المنافقون", nameEnglish: "Al-Munafiqun", nameBangla: "আল-মুনাফিকূন", meaningEn: "The Hypocrites", meaningBn: "মুনাফিকগণ", ayahCount: 11, revelationType: "Madinan" },
  { number: 64, slug: "at-taghabun", nameArabic: "التغابن", nameEnglish: "At-Taghabun", nameBangla: "আত-তাগাবুন", meaningEn: "The Mutual Disillusion", meaningBn: "ক্ষতি-লাভের দিন", ayahCount: 18, revelationType: "Madinan" },
  { number: 65, slug: "at-talaq", nameArabic: "الطلاق", nameEnglish: "At-Talaq", nameBangla: "আত-তালাক", meaningEn: "The Divorce", meaningBn: "তালাক", ayahCount: 12, revelationType: "Madinan" },
  { number: 66, slug: "at-tahrim", nameArabic: "التحريم", nameEnglish: "At-Tahrim", nameBangla: "আত-তাহরীম", meaningEn: "The Prohibition", meaningBn: "নিষিদ্ধকরণ", ayahCount: 12, revelationType: "Madinan" },
  { number: 67, slug: "al-mulk", nameArabic: "الملك", nameEnglish: "Al-Mulk", nameBangla: "আল-মুলক", meaningEn: "The Sovereignty", meaningBn: "সার্বভৌমত্ব", ayahCount: 30, revelationType: "Meccan" },
  { number: 68, slug: "al-qalam", nameArabic: "القلم", nameEnglish: "Al-Qalam", nameBangla: "আল-ক্বালাম", meaningEn: "The Pen", meaningBn: "কলম", ayahCount: 52, revelationType: "Meccan" },
  { number: 69, slug: "al-haqqah", nameArabic: "الحاقة", nameEnglish: "Al-Haqqah", nameBangla: "আল-হাক্কাহ", meaningEn: "The Reality", meaningBn: "সত্য ঘটনা", ayahCount: 52, revelationType: "Meccan" },
  { number: 70, slug: "al-maarij", nameArabic: "المعارج", nameEnglish: "Al-Ma'arij", nameBangla: "আল-মাআরিজ", meaningEn: "The Ascending Stairways", meaningBn: "উর্ধ্বারোহণের সোপান", ayahCount: 44, revelationType: "Meccan" },
  { number: 71, slug: "nuh", nameArabic: "نوح", nameEnglish: "Nuh", nameBangla: "নূহ", meaningEn: "Noah", meaningBn: "নূহ (আ.)", ayahCount: 28, revelationType: "Meccan" },
  { number: 72, slug: "al-jinn", nameArabic: "الجن", nameEnglish: "Al-Jinn", nameBangla: "আল-জিন", meaningEn: "The Jinn", meaningBn: "জিন জাতি", ayahCount: 28, revelationType: "Meccan" },
  { number: 73, slug: "al-muzzammil", nameArabic: "المزمل", nameEnglish: "Al-Muzzammil", nameBangla: "আল-মুযযাম্মিল", meaningEn: "The Enshrouded One", meaningBn: "বস্ত্রাবৃত", ayahCount: 20, revelationType: "Meccan" },
  { number: 74, slug: "al-muddaththir", nameArabic: "المدثر", nameEnglish: "Al-Muddaththir", nameBangla: "আল-মুদ্দাসসির", meaningEn: "The Cloaked One", meaningBn: "চাদরাবৃত", ayahCount: 56, revelationType: "Meccan" },
  { number: 75, slug: "al-qiyamah", nameArabic: "القيامة", nameEnglish: "Al-Qiyamah", nameBangla: "আল-কিয়ামাহ", meaningEn: "The Resurrection", meaningBn: "পুনরুত্থান", ayahCount: 40, revelationType: "Meccan" },
  { number: 76, slug: "al-insan", nameArabic: "الإنسان", nameEnglish: "Al-Insan", nameBangla: "আল-ইনসান", meaningEn: "The Man", meaningBn: "মানুষ", ayahCount: 31, revelationType: "Madinan" },
  { number: 77, slug: "al-mursalat", nameArabic: "المرسلات", nameEnglish: "Al-Mursalat", nameBangla: "আল-মুরসালাত", meaningEn: "The Emissaries", meaningBn: "প্রেরিত বায়ু", ayahCount: 50, revelationType: "Meccan" },
  { number: 78, slug: "an-naba", nameArabic: "النبإ", nameEnglish: "An-Naba", nameBangla: "আন-নাবা", meaningEn: "The Tidings", meaningBn: "মহাসংবাদ", ayahCount: 40, revelationType: "Meccan" },
  { number: 79, slug: "an-naziat", nameArabic: "النازعات", nameEnglish: "An-Nazi'at", nameBangla: "আন-নাযিয়াত", meaningEn: "Those who drag forth", meaningBn: "টেনে বেরকারী", ayahCount: 46, revelationType: "Meccan" },
  { number: 80, slug: "abasa", nameArabic: "عبس", nameEnglish: "'Abasa", nameBangla: "আবাসা", meaningEn: "He Frowned", meaningBn: "ভ্রূকুঞ্চিত করলেন", ayahCount: 42, revelationType: "Meccan" },
  { number: 81, slug: "at-takwir", nameArabic: "التكوير", nameEnglish: "At-Takwir", nameBangla: "আত-তাকভীর", meaningEn: "The Overthrowing", meaningBn: "গুটিয়ে নেওয়া", ayahCount: 29, revelationType: "Meccan" },
  { number: 82, slug: "al-infitar", nameArabic: "الإنفطار", nameEnglish: "Al-Infitar", nameBangla: "আল-ইনফিতার", meaningEn: "The Cleaving", meaningBn: "বিদীর্ণ হওয়া", ayahCount: 19, revelationType: "Meccan" },
  { number: 83, slug: "al-mutaffifin", nameArabic: "المطففين", nameEnglish: "Al-Mutaffifin", nameBangla: "আল-মুতাফফিফীন", meaningEn: "The Defrauding", meaningBn: "মাপে কমদানকারী", ayahCount: 36, revelationType: "Meccan" },
  { number: 84, slug: "al-inshiqaq", nameArabic: "الإنشقاق", nameEnglish: "Al-Inshiqaq", nameBangla: "আল-ইনশিকাক", meaningEn: "The Sundering", meaningBn: "ফেটে যাওয়া", ayahCount: 25, revelationType: "Meccan" },
  { number: 85, slug: "al-buruj", nameArabic: "البروج", nameEnglish: "Al-Buruj", nameBangla: "আল-বুরূজ", meaningEn: "The Mansions of the Stars", meaningBn: "নক্ষত্রপুঞ্জ", ayahCount: 22, revelationType: "Meccan" },
  { number: 86, slug: "at-tariq", nameArabic: "الطارق", nameEnglish: "At-Tariq", nameBangla: "আত-তারিক", meaningEn: "The Nightcommer", meaningBn: "রাতের আগন্তুক", ayahCount: 17, revelationType: "Meccan" },
  { number: 87, slug: "al-ala", nameArabic: "الأعلى", nameEnglish: "Al-A'la", nameBangla: "আল-আলা", meaningEn: "The Most High", meaningBn: "সর্বোচ্চ", ayahCount: 19, revelationType: "Meccan" },
  { number: 88, slug: "al-ghashiyah", nameArabic: "الغاشية", nameEnglish: "Al-Ghashiyah", nameBangla: "আল-গাশিয়াহ", meaningEn: "The Overwhelming", meaningBn: "আচ্ছন্নকারী", ayahCount: 26, revelationType: "Meccan" },
  { number: 89, slug: "al-fajr", nameArabic: "الفجر", nameEnglish: "Al-Fajr", nameBangla: "আল-ফাজর", meaningEn: "The Dawn", meaningBn: "ভোর", ayahCount: 30, revelationType: "Meccan" },
  { number: 90, slug: "al-balad", nameArabic: "البلد", nameEnglish: "Al-Balad", nameBangla: "আল-বালাদ", meaningEn: "The City", meaningBn: "নগরী", ayahCount: 20, revelationType: "Meccan" },
  { number: 91, slug: "ash-shams", nameArabic: "الشمس", nameEnglish: "Ash-Shams", nameBangla: "আশ-শামস", meaningEn: "The Sun", meaningBn: "সূর্য", ayahCount: 15, revelationType: "Meccan" },
  { number: 92, slug: "al-layl", nameArabic: "الليل", nameEnglish: "Al-Layl", nameBangla: "আল-লাইল", meaningEn: "The Night", meaningBn: "রাত্রি", ayahCount: 21, revelationType: "Meccan" },
  { number: 93, slug: "ad-duhaa", nameArabic: "الضحى", nameEnglish: "Ad-Duhaa", nameBangla: "আদ-দুহা", meaningEn: "The Morning Hours", meaningBn: "পূর্বাহ্ন", ayahCount: 11, revelationType: "Meccan" },
  { number: 94, slug: "ash-sharh", nameArabic: "الشرح", nameEnglish: "Ash-Sharh", nameBangla: "আল-ইনশিরাহ", meaningEn: "The Relief", meaningBn: "বক্ষ প্রশস্তকরণ", ayahCount: 8, revelationType: "Meccan" },
  { number: 95, slug: "at-tin", nameArabic: "التين", nameEnglish: "At-Tin", nameBangla: "আত-তীন", meaningEn: "The Fig", meaningBn: "ডুমুর", ayahCount: 8, revelationType: "Meccan" },
  { number: 96, slug: "al-alaq", nameArabic: "العلق", nameEnglish: "Al-'Alaq", nameBangla: "আল-আলাক", meaningEn: "The Clot", meaningBn: "রক্তপিণ্ড", ayahCount: 19, revelationType: "Meccan" },
  { number: 97, slug: "al-qadr", nameArabic: "القدر", nameEnglish: "Al-Qadr", nameBangla: "আল-কদর", meaningEn: "The Power", meaningBn: "মহিমান্বিত রাত", ayahCount: 5, revelationType: "Meccan" },
  { number: 98, slug: "al-bayyinah", nameArabic: "البينة", nameEnglish: "Al-Bayyinah", nameBangla: "আল-বাইয়্যিনাহ", meaningEn: "The Clear Proof", meaningBn: "সুস্পষ্ট প্রমাণ", ayahCount: 8, revelationType: "Madinan" },
  { number: 99, slug: "az-zalzalah", nameArabic: "الزلزلة", nameEnglish: "Az-Zalzalah", nameBangla: "আয-যিলযাল", meaningEn: "The Earthquake", meaningBn: "ভূমিকম্প", ayahCount: 8, revelationType: "Madinan" },
  { number: 100, slug: "al-adiyat", nameArabic: "العاديات", nameEnglish: "Al-'Adiyat", nameBangla: "আল-আদিয়াত", meaningEn: "The Courser", meaningBn: "অভিযানকারী অশ্ব", ayahCount: 11, revelationType: "Meccan" },
  { number: 101, slug: "al-qariah", nameArabic: "القارعة", nameEnglish: "Al-Qari'ah", nameBangla: "আল-কারিআহ", meaningEn: "The Calamity", meaningBn: "মহাগর্জন", ayahCount: 11, revelationType: "Meccan" },
  { number: 102, slug: "at-takathur", nameArabic: "التكاثر", nameEnglish: "At-Takathur", nameBangla: "আত-তাকাসুর", meaningEn: "The Rivalry in world increase", meaningBn: "প্রাচুর্যের প্রতিযোগিতা", ayahCount: 8, revelationType: "Meccan" },
  { number: 103, slug: "al-asr", nameArabic: "العصر", nameEnglish: "Al-'Asr", nameBangla: "আল-আসর", meaningEn: "The Declining Day", meaningBn: "সময়", ayahCount: 3, revelationType: "Meccan" },
  { number: 104, slug: "al-humazah", nameArabic: "الهمزة", nameEnglish: "Al-Humazah", nameBangla: "আল-হুমাযাহ", meaningEn: "The Traducer", meaningBn: "পরনিন্দাকারী", ayahCount: 9, revelationType: "Meccan" },
  { number: 105, slug: "al-fil", nameArabic: "الفيل", nameEnglish: "Al-Fil", nameBangla: "আল-ফীল", meaningEn: "The Elephant", meaningBn: "হস্তী", ayahCount: 5, revelationType: "Meccan" },
  { number: 106, slug: "quraysh", nameArabic: "قريش", nameEnglish: "Quraysh", nameBangla: "কুরাইশ", meaningEn: "Quraysh", meaningBn: "কুরাইশ", ayahCount: 4, revelationType: "Meccan" },
  { number: 107, slug: "al-maun", nameArabic: "الماعون", nameEnglish: "Al-Ma'un", nameBangla: "আল-মাঊন", meaningEn: "The Small kindnesses", meaningBn: "নিত্যপ্রয়োজনীয় বস্তু", ayahCount: 7, revelationType: "Meccan" },
  { number: 108, slug: "al-kawthar", nameArabic: "الكوثر", nameEnglish: "Al-Kawthar", nameBangla: "আল-কাওসার", meaningEn: "The Abundance", meaningBn: "প্রাচুর্য", ayahCount: 3, revelationType: "Meccan" },
  { number: 109, slug: "al-kafirun", nameArabic: "الكافرون", nameEnglish: "Al-Kafirun", nameBangla: "আল-কাফিরূন", meaningEn: "The Disbelievers", meaningBn: "অবিশ্বাসীগণ", ayahCount: 6, revelationType: "Meccan" },
  { number: 110, slug: "an-nasr", nameArabic: "النصر", nameEnglish: "An-Nasr", nameBangla: "আন-নাসর", meaningEn: "The Divine Support", meaningBn: "সাহায্য", ayahCount: 3, revelationType: "Madinan" },
  { number: 111, slug: "al-masad", nameArabic: "المسد", nameEnglish: "Al-Masad", nameBangla: "আল-লাহাব", meaningEn: "The Palm Fiber", meaningBn: "খেজুরের রশি", ayahCount: 5, revelationType: "Meccan" },
  { number: 112, slug: "al-ikhlas", nameArabic: "الإخلاص", nameEnglish: "Al-Ikhlas", nameBangla: "আল-ইখলাস", meaningEn: "The Sincerity", meaningBn: "একনিষ্ঠতা", ayahCount: 4, revelationType: "Meccan" },
  { number: 113, slug: "al-falaq", nameArabic: "الفلق", nameEnglish: "Al-Falaq", nameBangla: "আল-ফালাক", meaningEn: "The Daybreak", meaningBn: "ঊষা", ayahCount: 5, revelationType: "Meccan" },
  { number: 114, slug: "an-nas", nameArabic: "الناس", nameEnglish: "An-Nas", nameBangla: "আন-নাস", meaningEn: "Mankind", meaningBn: "মানবজাতি", ayahCount: 6, revelationType: "Meccan" },
];

export const VERIFIED_FALLBACK_AYAHS: Record<number, AyahItem[]> = {
  1: [
    { numberInSurah: 1, globalNumber: 1, arabic: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ", banglaPronunciation: "বিসমিল্লা-হির রাহমা-নির রাহীম", transliterationEn: "Bismillaahir Rahmaanir Raheem", bangla: "পরম করুণাময় অসীম দয়ালু আল্লাহর নামে শুরু করছি।", english: "In the name of Allah, the Entirely Merciful, the Especially Merciful.", tafsirBn: "কুরআনের সূচনা আল্লাহর নামে, যিনি অসীম দয়া ও করুণার আধার।", tafsirEn: "Opening in the name of Allah, affirming His mercy before all actions.", audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3" },
    { numberInSurah: 2, globalNumber: 2, arabic: "ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ", banglaPronunciation: "আলহামদু লিল্লা-হি রাব্বিল আ-লামীন", transliterationEn: "Alhamdu lillaahi Rabbil 'aalameen", bangla: "সকল প্রশংসা জগতসমূহের প্রতিপালক আল্লাহর জন্য।", english: "[All] praise is [due] to Allah, Lord of the worlds -", audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/2.mp3" },
    { numberInSurah: 3, globalNumber: 3, arabic: "ٱلرَّحْمَٰنِ ٱلرَّحِيمِ", banglaPronunciation: "আর রাহমা-নির রাহীম", transliterationEn: "Ar-Rahmaanir-Raheem", bangla: "যিনি পরম করুণাময় ও অসীম দয়ালু।", english: "The Entirely Merciful, the Especially Merciful,", audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/3.mp3" },
    { numberInSurah: 4, globalNumber: 4, arabic: "مَٰلِكِ يَوْمِ ٱلدِّينِ", banglaPronunciation: "মা-লিকি ইয়াওমিদ্দীন", transliterationEn: "Maaliki Yawmid-Deen", bangla: "যিনি বিচার দিনের মালিক।", english: "Sovereign of the Day of Recompense.", audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/4.mp3" },
    { numberInSurah: 5, globalNumber: 5, arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", banglaPronunciation: "ইয়্যা-কা না'বুদু ওয়া ইয়্যা-কা নাসতাঈন", transliterationEn: "Iyyaaka na'budu wa lyyaaka nasta'een", bangla: "আমরা কেবল তোমারই ইবাদত করি এবং কেবল তোমারই সাহায্য প্রার্থনা করি।", english: "It is You we worship and You we ask for help.", audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/5.mp3" },
    { numberInSurah: 6, globalNumber: 6, arabic: "ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ", banglaPronunciation: "ইহদিনাস সিরা-তাল মুস্তাকীম", transliterationEn: "Ihdinas-Siraatal-Mustaqeem", bangla: "আমাদেরকে সরল-সঠিক পথ দেখাও।", english: "Guide us to the straight path -", audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6.mp3" },
    { numberInSurah: 7, globalNumber: 7, arabic: "صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ", banglaPronunciation: "সিরা-তাল্লাযীনা আন'আমতা আলাইহিম গাইরিল মাগদূবি আলাইহিম ওয়ালাদ দ-ল্লীন", transliterationEn: "Siraatal-lazeena an'amta 'alaihim ghayril-maghdoobi 'alaihim wa lad-daaalleen", bangla: "তাদের পথ, যাদেরকে তুমি অনুগ্রহ দান করেছ; তাদের পথ নয়, যারা অভিশপ্ত ও পথভ্রষ্ট।", english: "The path of those upon whom You have bestowed favor, not of those who have evoked [Your] anger or of those who are astray.", audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/7.mp3" },
  ],
  103: [
    { numberInSurah: 1, globalNumber: 6177, arabic: "وَٱلْعَصْرِ", banglaPronunciation: "ওয়াল আসর", transliterationEn: "Wal-'Asr", bangla: "সময়ের শপথ,", english: "By time,", audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6177.mp3" },
    { numberInSurah: 2, globalNumber: 6178, arabic: "إِنَّ ٱلْإِنسَٰنَ لَفِى خُسْرٍ", banglaPronunciation: "ইন্নাল ইনসা-না লাফী খুসর", transliterationEn: "Innal insaana lafee khusr", bangla: "নিশ্চয়ই মানুষ ক্ষতির মধ্যে রয়েছে,", english: "Indeed, mankind is in loss,", audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6178.mp3" },
    { numberInSurah: 3, globalNumber: 6179, arabic: "إِلَّا ٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّٰلِحَٰتِ وَتَوَاصَوْا۟ بِٱلْحَقِّ وَتَوَاصَوْا۟ بِٱلصَّبْرِ", banglaPronunciation: "ইল্লাল্লাযীনা আ-মানূ ওয়া আমিলুস সা-লিহা-তি ওয়া তাওয়া-সাও বিল হাক্কি ওয়া তাওয়া-সাও বিস সাবর", transliterationEn: "Illal lazeena aamanoo wa 'amilus saalihaati wa tawaasaw bilhaqqi wa tawaasaw bissabr", bangla: "তারা ব্যতীত যারা ঈমান এনেছে, সৎকর্ম করেছে এবং পরস্পরকে সত্য ও ধৈর্যের উপদেশ দিয়েছে।", english: "Except for those who have believed and done righteous deeds and advised each other to truth and advised each other to patience.", audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6179.mp3" },
  ],
  112: [
    { numberInSurah: 1, globalNumber: 6222, arabic: "قُلْ هُوَ ٱللَّهُ أَحَدٌ", banglaPronunciation: "কুল হুওয়াল্লা-হু আহাদ", transliterationEn: "Qul huwal laahu ahad", bangla: "বলুন, তিনি আল্লাহ, এক ও অদ্বিতীয়।", english: "Say, \"He is Allah, [who is] One,", audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6222.mp3" },
    { numberInSurah: 2, globalNumber: 6223, arabic: "ٱللَّهُ ٱلصَّمَدُ", banglaPronunciation: "আল্লা-হুস সামাদ", transliterationEn: "Allahus-Samad", bangla: "আল্লাহ অমুখাপেক্ষী (সকলে তাঁর মুখাপেক্ষী)।", english: "Allah, the Eternal Refuge.", audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6223.mp3" },
    { numberInSurah: 3, globalNumber: 6224, arabic: "لَمْ يَلِدْ وَلَمْ يُولَدْ", banglaPronunciation: "লাম ইয়ালিদ ওয়া লাম ইয়ূলাদ", transliterationEn: "Lam yalid wa lam yoolad", bangla: "তিনি কাউকে জন্ম দেননি এবং তাঁকেও জন্ম দেওয়া হয়নি।", english: "He neither begets nor is born,", audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6224.mp3" },
    { numberInSurah: 4, globalNumber: 6225, arabic: "وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ", banglaPronunciation: "ওয়া লাম ইয়াকুল্লাহূ কুফুওয়ান আহাদ", transliterationEn: "Wa lam yakul-lahoo kufuwan ahad", bangla: "এবং তাঁর সমতুল্য কেউ নেই।", english: "Nor is there to Him any equivalent.\"", audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6225.mp3" },
  ],
  113: [
    { numberInSurah: 1, globalNumber: 6226, arabic: "قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ", banglaPronunciation: "কুল আঊযু বিরাব্বিল ফালাক্ব", transliterationEn: "Qul a'oozu bi-rabbil-falaq", bangla: "বলুন, আমি আশ্রয় প্রার্থনা করছি ভোরের প্রতিপালকের,", english: "Say, \"I seek refuge in the Lord of daybreak", audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6226.mp3" },
    { numberInSurah: 2, globalNumber: 6227, arabic: "مِن شَرِّ مَا خَلَقَ", banglaPronunciation: "মিন শাররি মা খালাক্ব", transliterationEn: "Min sharri maa khalaq", bangla: "তিনি যা সৃষ্টি করেছেন তার অনিষ্ট থেকে,", english: "From the evil of that which He created", audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6227.mp3" },
    { numberInSurah: 3, globalNumber: 6228, arabic: "وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ", banglaPronunciation: "ওয়া মিন শাররি গা-সিক্বিন ইযা ওয়াক্বাব", transliterationEn: "Wa min sharri ghaasiqin izaa waqab", bangla: "এবং অন্ধকার রাতের অনিষ্ট থেকে যখন তা গভীর হয়,", english: "And from the evil of darkness when it settles", audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6228.mp3" },
    { numberInSurah: 4, globalNumber: 6229, arabic: "وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِى ٱلْعُقَدِ", banglaPronunciation: "ওয়া মিন শাররিন নাফফা-ছা-তি ফিল উক্বাদ", transliterationEn: "Wa min sharrin-naffaathaati fil-'uqad", bangla: "এবং গ্রন্থিতে ফুঁকদানকারী নারীদের অনিষ্ট থেকে,", english: "And from the evil of the blowers in knots", audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6229.mp3" },
    { numberInSurah: 5, globalNumber: 6230, arabic: "وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ", banglaPronunciation: "ওয়া মিন শাররি হা-সিদিন ইযা হাসাদ", transliterationEn: "Wa min sharri haasidin izaa hasad", bangla: "এবং হিংসুকের অনিষ্ট থেকে যখন সে হিংসা করে।\"", english: "And from the evil of an envier when he envies.\"", audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6230.mp3" },
  ],
  114: [
    { numberInSurah: 1, globalNumber: 6231, arabic: "قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ", banglaPronunciation: "কুল আঊযু বিরাব্বিন না-স", transliterationEn: "Qul a'oozu bi-rabbin-naas", bangla: "বলুন, আমি আশ্রয় প্রার্থনা করছি মানুষের প্রতিপালকের,", english: "Say, \"I seek refuge in the Lord of mankind,", audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6231.mp3" },
    { numberInSurah: 2, globalNumber: 6232, arabic: "مَلِكِ ٱلنَّاسِ", banglaPronunciation: "মালিকিন না-স", transliterationEn: "Malikin-naas", bangla: "মানুষের অধিপতির,", english: "The Sovereign of mankind,", audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6232.mp3" },
    { numberInSurah: 3, globalNumber: 6233, arabic: "إِلَٰهِ ٱلنَّاسِ", banglaPronunciation: "ইলা-হিন না-স", transliterationEn: "Ilaahin-naas", bangla: "মানুষের উপাস্যের (নিকট),", english: "The God of mankind,", audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6233.mp3" },
    { numberInSurah: 4, globalNumber: 6234, arabic: "مِن شَرِّ ٱلْوَسْوَاسِ ٱلْخَنَّاسِ", banglaPronunciation: "মিন শাররিল ওয়াসওয়া-সিল খান্না-স", transliterationEn: "Min sharril-waswaasil-khannaas", bangla: "আত্মগোপনকারী কুমন্ত্রণাদাতার অনিষ্ট থেকে,", english: "From the evil of the retreating whisperer -", audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6234.mp3" },
    { numberInSurah: 5, globalNumber: 6235, arabic: "ٱلَّذِى يُوَسْوِسُ فِى صُدُورِ ٱلنَّاسِ", banglaPronunciation: "আল্লাযী ইউওয়াসউইসু ফী সুদূরিন না-স", transliterationEn: "Allazee yuwaswisu fee sudoorin-naas", bangla: "যে মানুষের অন্তরে কুমন্ত্রণা দেয়,", english: "Who whispers [evil] into the breasts of mankind -", audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6235.mp3" },
    { numberInSurah: 6, globalNumber: 6236, arabic: "مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ", banglaPronunciation: "মিনাল জিন্নাতি ওয়ান্না-স", transliterationEn: "Minal-jinnati wan-naas", bangla: "জিন ও মানুষের মধ্য থেকে।\"", english: "From among the jinn and mankind.\"", audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6236.mp3" },
  ],
};

export interface DailyAyah {
  surahNumber: number;
  surahSlug: string;
  surahNameBn: string;
  surahNameEn: string;
  ayahNumber: number;
  arabic: string;
  banglaPronunciation: string;
  bangla: string;
  english: string;
  audioUrl: string;
}

const DAILY_AYAHS: DailyAyah[] = [
  {
    surahNumber: 94,
    surahSlug: "ash-sharh",
    surahNameBn: "সূরা আল-ইনশিরাহ",
    surahNameEn: "Surah Ash-Sharh",
    ayahNumber: 6,
    arabic: "إِنَّ مَعَ ٱلْعُسْرِ يُسْرًا",
    banglaPronunciation: "ইন্না মা'আল উসরি ইউসরা",
    bangla: "নিশ্চয়ই কষ্টের সাথেই স্বস্তি রয়েছে।",
    english: "Indeed, with hardship [will be] ease.",
    audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6096.mp3",
  },
  {
    surahNumber: 2,
    surahSlug: "al-baqarah",
    surahNameBn: "সূরা আল-বাকারা",
    surahNameEn: "Surah Al-Baqarah",
    ayahNumber: 153,
    arabic: "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱسْتَعِينُوا۟ بِٱلصَّبْرِ وَٱلصَّلَوٰةِ ۚ إِنَّ ٱللَّهَ مَعَ ٱلصَّٰبِرِينَ",
    banglaPronunciation: "ইয়া আইয়্যুহাল্লাযীনা আ-মানুসতাঈনূ বিসসাবরি ওয়াস সালা-হ, ইন্নাল্লা-হা মা'আস সা-বিরীন",
    bangla: "হে ঈমানদারগণ! তোমরা ধৈর্য ও নামাজের মাধ্যমে সাহায্য প্রার্থনা কর। নিশ্চয়ই আল্লাহ ধৈর্যশীলদের সাথে আছেন।",
    english: "O you who have believed, seek help through patience and prayer. Indeed, Allah is with the patient.",
    audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/160.mp3",
  },
  {
    surahNumber: 13,
    surahSlug: "ar-rad",
    surahNameBn: "সূরা আর-রাদ",
    surahNameEn: "Surah Ar-Ra'd",
    ayahNumber: 28,
    arabic: "أَلَا بِذِكْرِ ٱللَّهِ تَطْمَئِنُّ ٱلْقُلُوبُ",
    banglaPronunciation: "আলা বিযিকরিল্লা-হি তাত্বমা-ইন্নুল কুলূব",
    bangla: "জেনে রাখো, আল্লাহর স্মরণেই হৃদয় প্রশান্তি লাভ করে।",
    english: "Unquestionably, by the remembrance of Allah hearts are assured.",
    audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/1735.mp3",
  },
];

export function getDailyAyah(date = new Date()): DailyAyah {
  const dayIndex = Math.floor(date.getTime() / 86400000) % DAILY_AYAHS.length;
  return DAILY_AYAHS[dayIndex];
}

export function getSurahBySlugOrNumber(param: string): SurahMeta | undefined {
  const num = Number(param);
  if (!Number.isNaN(num)) {
    return SURAH_LIST.find((s) => s.number === num);
  }
  return SURAH_LIST.find((s) => s.slug === param.toLowerCase());
}

export async function fetchSurahAyahs(surahNumber: number): Promise<AyahItem[]> {
  try {
    const res = await fetch(
      `https://api.alquran.cloud/v1/surah/${surahNumber}/editions/quran-uthmani,bn.bengali,en.sahih,en.transliteration`,
      { next: { revalidate: 86400 } }
    );
    if (!res.ok) throw new Error("API error");
    const json = await res.json();
    if (json.code !== 200 || !Array.isArray(json.data) || json.data.length < 3) {
      throw new Error("Invalid API shape");
    }
    const [ar, bn, en, tr] = json.data;
    const curated = VERIFIED_FALLBACK_AYAHS[surahNumber];
    return ar.ayahs.map((a: { numberInSurah: number; number: number; text: string }, idx: number) => ({
      numberInSurah: a.numberInSurah,
      globalNumber: a.number,
      arabic: a.text,
      bangla: bn.ayahs[idx]?.text ?? "",
      banglaPronunciation:
        curated?.[idx]?.banglaPronunciation || arabicToBanglaPronunciation(a.text),
      transliterationEn: tr?.ayahs?.[idx]?.text ?? curated?.[idx]?.transliterationEn ?? "",
      english: en.ayahs[idx]?.text ?? "",
      tafsirBn: curated?.[idx]?.tafsirBn,
      tafsirEn: curated?.[idx]?.tafsirEn,
      audioUrl: `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${a.number}.mp3`,
    }));
  } catch {
    return VERIFIED_FALLBACK_AYAHS[surahNumber] ?? [];
  }
}
