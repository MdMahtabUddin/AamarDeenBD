export type Language = "bn" | "en";

export interface Dictionary {
  brand: string;
  brandBn: string;
  tagline: string;
  greeting: string;
  nav: {
    home: string;
    prayer: string;
    quran: string;
    dua: string;
    hadith: string;
    dhikr: string;
    qibla: string;
    zakat: string;
    ramadan: string;
    knowledge: string;
    more: string;
    search: string;
    profile: string;
    askAi: string;
    mosques: string;
    calendar: string;
    amal: string;
    namesOfAllah: string;
    admin: string;
    login: string;
    logout: string;
  };
  home: {
    nextPrayer: string;
    countdown: string;
    location: string;
    viewFullPrayer: string;
    todaysQuran: string;
    todaysDua: string;
    dailyAmal: string;
    dhikrCounter: string;
    quickActions: string;
    readFullSurah: string;
    listen: string;
    share: string;
    articles: string;
    nearbyMosques: string;
    islamicCalendar: string;
    complete: string;
    dayStreak: string;
  };
  prayers: {
    Fajr: string;
    Sunrise: string;
    Dhuhr: string;
    Asr: string;
    Maghrib: string;
    Isha: string;
  };
  common: {
    searchPlaceholder: string;
    bookmark: string;
    bookmarked: string;
    copy: string;
    copied: string;
    share: string;
    loading: string;
    error: string;
    retry: string;
    save: string;
    reset: string;
    reportIncorrect: string;
    close: string;
    seeAll: string;
  };
}

export const dictionaries: Record<Language, Dictionary> = {
  bn: {
    brand: "AmarDeen",
    brandBn: "আমার দ্বীন",
    tagline: "আপনার প্রতিদিনের দ্বীনি সঙ্গী",
    greeting: "আসসালামু আলাইকুম",
    nav: {
      home: "হোম",
      prayer: "নামাজের সময়",
      quran: "কুরআন",
      dua: "দোয়া",
      hadith: "হাদিস",
      dhikr: "যিকির",
      qibla: "কিবলা",
      zakat: "যাকাত",
      ramadan: "রমজান",
      knowledge: "দ্বীনি জ্ঞান",
      more: "আরও",
      search: "অনুসন্ধান",
      profile: "প্রোফাইল",
      askAi: "আমার দ্বীন AI",
      mosques: "নিকটস্থ মসজিদ",
      calendar: "ইসলামিক ক্যালেন্ডার",
      amal: "দৈনিক আমল",
      namesOfAllah: "আল্লাহর ৯৯ নাম",
      admin: "অ্যাডমিন",
      login: "লগইন",
      logout: "লগআউট",
    },
    home: {
      nextPrayer: "পরবর্তী নামাজ",
      countdown: "বাকি সময়",
      location: "অবস্থান",
      viewFullPrayer: "সম্পূর্ণ নামাজের সময়সূচি দেখুন",
      todaysQuran: "আজকের কুরআনের আয়াত",
      todaysDua: "আজকের দোয়া",
      dailyAmal: "দৈনিক আমল",
      dhikrCounter: "যিকির কাউন্টার",
      quickActions: "দ্রুত সেবা",
      readFullSurah: "সম্পূর্ণ সূরা পড়ুন",
      listen: "শুনুন",
      share: "শেয়ার করুন",
      articles: "দ্বীনি জিজ্ঞাসা ও প্রবন্ধ",
      nearbyMosques: "নিকটস্থ মসজিদ",
      islamicCalendar: "ইসলামিক ক্যালেন্ডার",
      complete: "সম্পন্ন",
      dayStreak: "দিনের ধারাবাহিকতা",
    },
    prayers: {
      Fajr: "ফজর",
      Sunrise: "সূর্যোদয়",
      Dhuhr: "যোহর",
      Asr: "আসর",
      Maghrib: "মাগরিব",
      Isha: "ইশা",
    },
    common: {
      searchPlaceholder: "কুরআন, হাদিস, দোয়া বা মাসআলা খুঁজুন...",
      bookmark: "বুকমার্ক",
      bookmarked: "সংরক্ষিত",
      copy: "কপি",
      copied: "কপি হয়েছে",
      share: "শেয়ার",
      loading: "লোড হচ্ছে...",
      error: "তথ্য লোড করতে সমস্যা হয়েছে",
      retry: "আবার চেষ্টা করুন",
      save: "সংরক্ষণ করুন",
      reset: "রিসেট",
      reportIncorrect: "ভুল তথ্য রিপোর্ট করুন",
      close: "বন্ধ করুন",
      seeAll: "সব দেখুন",
    },
  },
  en: {
    brand: "AmarDeen",
    brandBn: "আমার দ্বীন",
    tagline: "Your Daily Islamic Companion",
    greeting: "Assalamu Alaikum",
    nav: {
      home: "Home",
      prayer: "Prayer Times",
      quran: "Quran",
      dua: "Dua",
      hadith: "Hadith",
      dhikr: "Dhikr",
      qibla: "Qibla",
      zakat: "Zakat",
      ramadan: "Ramadan",
      knowledge: "Islamic Knowledge",
      more: "More",
      search: "Search",
      profile: "Profile",
      askAi: "Ask AmarDeen AI",
      mosques: "Nearby Mosques",
      calendar: "Islamic Calendar",
      amal: "Daily Amal",
      namesOfAllah: "99 Names of Allah",
      admin: "Admin",
      login: "Sign In",
      logout: "Sign Out",
    },
    home: {
      nextPrayer: "NEXT PRAYER",
      countdown: "Countdown",
      location: "Location",
      viewFullPrayer: "View Full Prayer Times",
      todaysQuran: "Today's Quran Ayah",
      todaysDua: "Today's Dua",
      dailyAmal: "Daily Amal",
      dhikrCounter: "Dhikr Counter",
      quickActions: "Quick Actions",
      readFullSurah: "Read Full Surah",
      listen: "Listen",
      share: "Share",
      articles: "Islamic Knowledge & Q&A",
      nearbyMosques: "Nearby Mosques",
      islamicCalendar: "Islamic Calendar",
      complete: "Complete",
      dayStreak: "Day Streak",
    },
    prayers: {
      Fajr: "Fajr",
      Sunrise: "Sunrise",
      Dhuhr: "Dhuhr",
      Asr: "Asr",
      Maghrib: "Maghrib",
      Isha: "Isha",
    },
    common: {
      searchPlaceholder: "Search Quran, Hadith, Duas, or Articles...",
      bookmark: "Bookmark",
      bookmarked: "Saved",
      copy: "Copy",
      copied: "Copied",
      share: "Share",
      loading: "Loading...",
      error: "Failed to load data",
      retry: "Try Again",
      save: "Save",
      reset: "Reset",
      reportIncorrect: "Report incorrect content",
      close: "Close",
      seeAll: "See All",
    },
  },
};
