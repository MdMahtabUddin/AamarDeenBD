import { KnowledgeArticle } from "@/lib/types";
import { EXTRA_KNOWLEDGE_ARTICLES } from "@/lib/services/knowledge-extra";

const BASE_KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    id: "namazer-foroj",
    slug: "namazer-foroj-koyti",
    category: "Salah",
    questionBn: "নামাজের ফরজ কয়টি ও কী কী?",
    questionEn: "How many Fard (obligatory acts) are there in Salah?",
    shortAnswerBn:
      "হানাফী মাযহাব অনুযায়ী নামাজের মোট ফরজ ১৩টি (বাইরে ৭টি আহকাম ও ভেতরে ৬টি আরকান), তবে কোনো কোনো বর্ণনায় সিজদাহ থেকে উঠে বসা (জলসা) ও সালামের পূর্বে ধীরস্থিরতাকেও অন্তর্ভুক্ত করা হয়।",
    shortAnswerEn:
      "In the Hanafi school, there are 13 Fard acts (7 conditions outside Salah, 6 pillars inside). Other schools (Shafi'i, Maliki, Hanbali) list 14 pillars (Arkan) including tranquility (Tuma'ninah) in each posture.",
    detailedExplanationBn:
      "নামাজ শুদ্ধ হওয়ার জন্য নামাজ শুরুর পূর্বে ৭টি শর্ত (আহকাম) পূরণ করা আবশ্যক: (১) শরীর পাক হওয়া, (২) কাপড় পাক হওয়া, (৩) নামাজের স্থান পাক হওয়া, (৪) সতর ঢাকা, (৫) কিবলামুখী হওয়া, (৬) ওয়াক্ত হওয়া, (৭) নিয়ত করা। আর নামাজের ভেতরে ৬টি ফরজ (আরকান): (১) তাকবীরে তাহরীমা বলা, (২) দাঁড়িয়ে নামাজ পড়া (সক্ষম হলে), (৩) কিরাআত পড়া, (৪) রুকু করা, (৫) দুই সিজদাহ করা, (৬) শেষ বৈঠকে তাশাহুদ পরিমাণ বসা।",
    detailedExplanationEn:
      "Before starting Salah, conditions (Shurut) include physical purity, clean clothes, clean place, covering the Awrah, facing Qiblah, valid prayer time, and intention. Inside Salah, essential pillars include Takbiratul Ihram, standing if able, reciting Quran, bowing (Ruku), two prostrations (Sujud) per rak'ah, and the final sitting.",
    quranReferences: ["Surah Al-Baqarah 2:238", "Surah Al-Muzzammil 73:20", "Surah Al-Hajj 22:77"],
    hadithReferences: ["Sahih al-Bukhari 757 (Hadith of the man who prayed poorly)", "Sahih al-Bukhari 1 (Intentions)"],
    scholarReferences: ["Al-Hidayah (Hanafi)", "Al-Majmu' (Imam Nawawi, Shafi'i)"],
    madhhabNotesBn:
      "মাযহাবগত পার্থক্য: শাফেয়ী, মালেকী ও হাম্বলী মাযহাবে প্রত্যেক রুকনে ধীরস্থিরতা (তুমানীনাহ), সালাম ফেরানো এবং প্রথম তাকবীরের পর নিয়ত/সাজদার মাঝখানে বসা—এগুলোকেও সরাসরি রুকন (ফরজ) গণ্য করা হয়। হানাফী মাযহাবে ধীরস্থিরতা ও সালাম ফেরানো ওয়াজিব পর্যায়ের।",
    madhhabNotesEn:
      "Madhhab Differences: The Shafi'i, Maliki, and Hanbali schools classify tranquility (Tuma'ninah), sitting between the two prostrations, and ending with Taslim as Fard pillars (Arkan), whereas the Hanafi school classifies Tuma'ninah and Taslim as Wajib (strongly obligatory).",
    relatedSlugs: ["ojur-foroj-koyti", "sofore-namaz-ki-bhabe-porte-hoy"],
  },
  {
    id: "ojur-foroj",
    slug: "ojur-foroj-koyti",
    category: "Purification",
    questionBn: "ওযুর ফরজ কয়টি ও কী কী?",
    questionEn: "What are the Fard (obligatory) acts of Wudu?",
    shortAnswerBn:
      "কুরআনের সূরা মায়িদার ৬ নম্বর আয়াত অনুযায়ী ওযুর মূল ফরজ ৪টি: মুখমণ্ডল ধোয়া, কনুইসহ দুই হাত ধোয়া, মাথা মাসেহ করা এবং টাখনুসহ দুই পা ধোয়া।",
    shortAnswerEn:
      "Based on Surah Al-Ma'idah (5:6), there are 4 core Fard acts in Wudu: washing the face, washing both arms up to the elbows, wiping the head, and washing both feet up to the ankles.",
    detailedExplanationBn:
      "আল্লাহ তাআলা বলেন: 'হে মুমিনগণ! যখন তোমরা নামাজের জন্য প্রস্তুত হবে, তখন তোমাদের মুখ ও কনুই পর্যন্ত হাত ধৌত কর, মাথা মাসেহ কর এবং টাখনু পর্যন্ত পা ধৌত কর।' (সূরা মায়িদা ৫:৬)। এই চারটি কাজ ব্যতীত ওযু শুদ্ধ হয় না।",
    detailedExplanationEn:
      "Allah commands in Surah Al-Ma'idah 5:6 to wash the face, wash the hands/arms to the elbows, wipe the head, and wash the feet to the ankles before prayer.",
    quranReferences: ["Surah Al-Ma'idah 5:6"],
    hadithReferences: ["Sahih al-Bukhari 159", "Sahih Muslim 226"],
    scholarReferences: ["Tafsir Ibn Kathir (5:6)", "Al-Fiqh al-Islami wa Adillatuhu"],
    madhhabNotesBn:
      "মাযহাবগত পার্থক্য: হানাফী মাযহাবে ওযুতে নিয়ত ও ধারাবাহিকতা (তারতীব) সুন্নত, এবং মাথার এক-চতুর্থাংশ মাসেহ করা ফরজ। শাফেয়ী ও হাম্বলী মাযহাবে নিয়ত ও ধারাবাহিকতাও ফরজ, এবং শাফেয়ীতে মাথার সামান্য অংশ মাসেহ করলেই ফরজ আদায় হয়, আর মালেকী ও হাম্বলীতে সম্পূর্ণ মাথা মাসেহ করা আবশ্যক।",
    madhhabNotesEn:
      "Madhhab Differences: Hanafis consider intention and sequence Sunnah and require wiping 1/4 of the head. Shafi'is and Hanbalis consider intention and sequence Fard; Malikis and Hanbalis require wiping the entire head.",
    relatedSlugs: ["gosoler-foroj-koyti", "namazer-foroj-koyti"],
  },
  {
    id: "gosoler-foroj",
    slug: "gosoler-foroj-koyti",
    category: "Purification",
    questionBn: "গোসলের ফরজ কয়টি ও কী কী?",
    questionEn: "What are the Fard (obligatory) acts of Ghusl?",
    shortAnswerBn:
      "হানাফী মাযহাব অনুযায়ী গোসলের ফরজ ৩টি: (১) ভালোভাবে কুলি করা, (২) নাকে পানি দেওয়া এবং (৩) সমস্ত শরীর এমনভাবে ধৌত করা যেন এক চুল পরিমাণ স্থানও শুকনো না থাকে।",
    shortAnswerEn:
      "In the Hanafi school, Ghusl has 3 Fard acts: rinsing the mouth thoroughly, rinsing the nose, and washing the entire body so no spot remains dry.",
    detailedExplanationBn:
      "ফরজ গোসলের ক্ষেত্রে শরীরের প্রতিটি অংশে পানি পৌঁছানো আবশ্যক। হানাফী ফিকহ অনুযায়ী কুলি ও নাকে পানি দেওয়া শরীরের বাহ্যিক অংশের অন্তর্ভুক্ত হওয়ায় এগুলো ফরজ।",
    detailedExplanationEn:
      "Ghusl requires water to reach every external part of the body. In Hanafi jurisprudence, the inside of the mouth and nose are treated as obligatory to wash during Ghusl.",
    quranReferences: ["Surah Al-Ma'idah 5:6"],
    hadithReferences: ["Sahih al-Bukhari 248", "Sahih Muslim 316"],
    scholarReferences: ["Al-Hidayah", "Fatawa Hindiyyah"],
    madhhabNotesBn:
      "মাযহাবগত পার্থক্য: শাফেয়ী ও মালেকী মাযহাবে ফরজ গোসলে নিয়ত করা এবং সমস্ত শরীর ধোয়া ফরজ; কুলি ও নাকে পানি দেওয়া সুন্নত। হাম্বলী মাযহাবে নিয়তের সাথে কুলি ও নাকে পানি দেওয়াও ফরজ।",
    madhhabNotesEn:
      "Madhhab Differences: Shafi'i and Maliki schools consider intention and washing the entire body Fard, while rinsing mouth/nose is Sunnah. Hanbalis include mouth/nose rinsing as Fard along with intention.",
    relatedSlugs: ["ojur-foroj-koyti"],
  },
  {
    id: "sofore-namaz",
    slug: "sofore-namaz-ki-bhabe-porte-hoy",
    category: "Salah",
    questionBn: "সফরে নামাজ কিভাবে পড়তে হয় (কসর নামাজ)?",
    questionEn: "How is prayer performed while traveling (Qasr Salah)?",
    shortAnswerBn:
      "সফরের অবস্থায় ৪ রাকাত বিশিষ্ট ফরজ নামাজ (যোহর, আসর ও ইশা) কমিয়ে ২ রাকাত পড়তে হয়, যাকে কসর বলা হয়। ফজর (২ রাকাত) ও মাগরিব (৩ রাকাত) পূর্ণই পড়তে হয়।",
    shortAnswerEn:
      "During valid travel, 4-rak'ah obligatory prayers (Dhuhr, Asr, Isha) are shortened to 2 rak'ahs (Qasr). Fajr (2) and Maghrib (3) remain unchanged.",
    detailedExplanationBn:
      "আল্লাহ তাআলা কুরআনে সফরে নামাজ সংক্ষিপ্ত করার অনুমতি দিয়েছেন (সূরা নিসা ৪:১০১)। মুসাফির ব্যক্তি মুসাফির ইমামের পেছনে ২ রাকাত পড়বেন, তবে স্থানীয় (মুকীম) ইমামের পেছনে ইক্তেদা করলে পূর্ণ ৪ রাকাতই পড়বেন।",
    detailedExplanationEn:
      "The Quran permits shortening prayer while traveling (4:101). If praying behind a resident Imam, the traveler completes all 4 rak'ahs.",
    quranReferences: ["Surah An-Nisa 4:101"],
    hadithReferences: ["Sahih Muslim 686", "Sahih al-Bukhari 1086"],
    scholarReferences: ["Zad al-Ma'ad", "Al-Bahr ar-Ra'iq"],
    madhhabNotesBn:
      "মাযহাবগত পার্থক্য: (১) দূরত্ব: হানাফী মাযহাবে প্রায় ৭৭-৭৮ কিমি (৪৮ মাইল), আর জমহুর (শাফেয়ী, মালেকী, হাম্বলী) অনুযায়ী প্রায় ৮০-৮৫ কিমি। (২) অবস্থানকাল: হানাফী মতে ১৫ দিন বা তার বেশি থাকার নিয়ত করলে মুকীম হয়ে যাবে; শাফেয়ী ও মালেকী মতে ৪ দিন (আসা-যাওয়ার দিন ছাড়া); হাম্বলী মতে ৪ দিন বা ২০ ওয়াক্ত। (৩) জমা (দুই ওয়াক্ত একত্রে পড়া): জমহুর আলেমদের মতে সফরে যোহর-আসর ও মাগরিব-ইশা একত্রে পড়া বৈধ; হানাফী মতে কেবল আরাফাহ ও মুযদালিফা ছাড়া ওয়াক্তের ভেতর 'জমায়ে সূরী' (প্রথম ওয়াক্তের শেষ ও দ্বিতীয়টির শুরুতে) পড়া উত্তম।",
    madhhabNotesEn:
      "Madhhab Differences: Distance is ~78–85 km across major schools. Stay threshold: 15 days in Hanafi fiqh vs. 4 days in Shafi'i, Maliki, and Hanbali fiqh. Combining prayers (Jam') is permitted during travel in Shafi'i, Maliki, and Hanbali schools, while Hanafis restrict actual combining to Arafah and Muzdalifah.",
    relatedSlugs: ["namazer-foroj-koyti"],
  },
  {
    id: "zakat-kader",
    slug: "zakat-kader-dewa-jay",
    category: "Zakat",
    questionBn: "যাকাত কাদেরকে দেওয়া যায় (যাকাতের ৮টি খাত)?",
    questionEn: "Who is eligible to receive Zakat?",
    shortAnswerBn:
      "সূরা আত-তাওবার ৬০ নম্বর আয়াত অনুযায়ী যাকাত ব্যয়ের নির্ধারিত খাত ৮টি: ফকির, মিসকিন, যাকাত আদায়কারী কর্মচারী, ইসলামের প্রতি আকৃষ্ট হৃদয়ের মানুষ, দাসমুক্তি, ঋণগ্রস্ত ব্যক্তি, আল্লাহর পথে এবং মুসাফির।",
    shortAnswerEn:
      "Surah At-Tawbah (9:60) specifies 8 eligible categories: the poor (Fuqara), the needy (Masakin), Zakat administrators, those whose hearts are to be reconciled, freeing captives, those in debt, in the cause of Allah, and the stranded traveler.",
    detailedExplanationBn:
      "পিতা-মাতা, দাদা-দাদী (ঊর্ধ্বতন), সন্তান-সন্ততি (অধস্তন), স্বামী-স্ত্রী এবং অমুসলিম বা সম্পদশালী (নিসাব পরিমাণ সম্পদের মালিক) ব্যক্তিকে যাকাত দেওয়া যায় না। ভাই-বোন, চাচা-ফুফু, মামা-খালা ও নিকটাত্মীয়রা যদি দরিদ্র হন, তবে তাঁদেরকে যাকাত দেওয়া উত্তম ও দ্বিগুণ সওয়াবের কাজ।",
    detailedExplanationEn:
      "Zakat cannot be given to one's parents, grandparents, children, grandchildren, spouse, or wealthy individuals above Nisab. Giving to eligible poor relatives carries dual reward.",
    quranReferences: ["Surah At-Tawbah 9:60"],
    hadithReferences: ["Sunan Abi Dawud 1630", "Sunan at-Tirmidhi 658"],
    scholarReferences: ["Fiqh az-Zakat (Dr. Yusuf al-Qaradawi)", "Kitab al-Amwal"],
    relatedSlugs: ["zakater-hisab-nisab-koto"],
  },
  {
    id: "roza-bhonger-karon",
    slug: "roza-bhonger-karon-ki",
    category: "Fasting",
    questionBn: "রোজা ভঙ্গের প্রধান কারণসমূহ কী কী?",
    questionEn: "What are the main nullifiers of fasting?",
    shortAnswerBn:
      "ইচ্ছাকৃতভাবে পানাহার করা, স্ত্রী-সহবাস করা, ইচ্ছাকৃতভাবে মুখ ভরে বমি করা এবং হায়েয-নিফাস শুরু হওয়া রোজা ভঙ্গের প্রধান কারণ। ভুলে খেয়ে ফেললে রোজা ভাঙে না।",
    shortAnswerEn:
      "Intentional eating or drinking, marital intimacy during fasting hours, deliberate vomiting, and menstruation/postnatal bleeding invalidate the fast. Eating or drinking out of forgetfulness does not break the fast.",
    detailedExplanationBn:
      "নবী (সা.) বলেছেন: 'যে ব্যক্তি রোজা অবস্থায় ভুলে খেয়ে ফেলে বা পান করে, সে যেন তার রোজা পূর্ণ করে; কারণ আল্লাহই তাকে খাইয়েছেন ও পান করিয়েছেন।' (সহীহ বুখারী ১৯৩৩)।",
    detailedExplanationEn:
      "The Prophet (peace be upon him) taught that whoever forgets and eats or drinks should complete their fast, for Allah fed and gave them drink (Sahih al-Bukhari 1933).",
    quranReferences: ["Surah Al-Baqarah 2:187"],
    hadithReferences: ["Sahih al-Bukhari 1933", "Sunan at-Tirmidhi 720"],
    scholarReferences: ["Majmu' Fatawa", "Bahishti Zewar"],
    madhhabNotesBn:
      "আধুনিক চিকিৎসা (যেমন ইনহেলার, ইনজেকশন, রক্ত নেওয়া): পুষ্টিকর স্যালাইন রোজা ভেঙে দেয়। অ-পুষ্টিকর ইনজেকশন বা অ্যাজমা ইনহেলার নিয়ে আধুনিক ফিকহবিদদের মধ্যে মতপার্থক্য রয়েছে—অনেকে ইনহেলারকে প্রয়োজনে বৈধ বলেছেন, আবার অনেকে সতর্কতাবশত পরবর্তীতে কাযা করার পরামর্শ দেন। ব্যক্তিগত অবস্থায় আলেমের পরামর্শ নিন।",
    madhhabNotesEn:
      "Contemporary Medical Notes: Nutritional IV drips break the fast. Scholars differ on non-nutritional injections and asthma inhalers; consult a local scholar for medical exemptions.",
    relatedSlugs: ["rozar-niyot-bangla-uccharon", "sehri-o-iftarer-dua"],
  },
  {
    id: "tahajjud-niyom",
    slug: "tahajjud-namazer-niyom-ki",
    category: "Salah",
    questionBn: "তাহাজ্জুদ নামাজের সময় ও নিয়ম কী?",
    questionEn: "What is the time and method of Tahajjud prayer?",
    shortAnswerBn:
      "ইশার নামাজের পর থেকে সুবহে সাদিকের (ফজরের ওয়াক্ত) আগ পর্যন্ত যেকোনো সময় তাহাজ্জুদ পড়া যায়, তবে রাতের শেষ তৃতীয়াংশে পড়া সর্বোত্তম। এটি ২ রাকাত করে ২ থেকে ৮ বা ততোধিক রাকাত পড়া যায়।",
    shortAnswerEn:
      "Tahajjud can be prayed after Isha until Fajr begins, with the last third of the night being the most virtuous. It is prayed in sets of two rak'ahs.",
    detailedExplanationBn:
      "সহীহ বুখারী ও মুসলিমের হাদিস অনুযায়ী রাসূলুল্লাহ (সা.) সাধারণত রাতে ২ রাকাত করে ৮ রাকাত এবং শেষে ৩ রাকাত বিতরসহ মোট ১১ রাকাত (কখনো ১৩ রাকাত) আদায় করতেন।",
    detailedExplanationEn:
      "According to Sahih al-Bukhari (1139) and Sahih Muslim, the Prophet (peace be upon him) prayed sets of two rak'ahs, commonly totaling 8 rak'ahs plus Witr.",
    quranReferences: ["Surah Al-Isra 17:79", "Surah As-Sajdah 32:16"],
    hadithReferences: ["Sahih al-Bukhari 1145", "Sahih Muslim 758"],
    scholarReferences: ["Riyad as-Salihin"],
    relatedSlugs: ["namazer-foroj-koyti", "bitor-namazer-niyom", "tarabir-namaz-koto-rakat"],
  },
];

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  ...BASE_KNOWLEDGE_ARTICLES,
  ...EXTRA_KNOWLEDGE_ARTICLES,
];
