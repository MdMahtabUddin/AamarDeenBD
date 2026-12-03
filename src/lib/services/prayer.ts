import {
  Coordinates,
  CalculationMethod,
  PrayerTimes,
  Madhab,
  HighLatitudeRule,
  Qibla,
  CalculationParameters,
} from "adhan";
import { LocationConfig, PrayerSettings } from "@/lib/types";

export const KAABA_COORDS = { lat: 21.4225, lng: 39.8262 };

export const BANGLADESH_CITIES: Record<string, LocationConfig> = {
  dhaka: {
    name: "Dhaka, Bangladesh",
    nameBn: "ঢাকা, বাংলাদেশ",
    city: "Dhaka",
    country: "Bangladesh",
    lat: 23.8103,
    lng: 90.4125,
  },
  chittagong: {
    name: "Chittagong, Bangladesh",
    nameBn: "চট্টগ্রাম, বাংলাদেশ",
    city: "Chittagong",
    country: "Bangladesh",
    lat: 22.3569,
    lng: 91.7832,
  },
  sylhet: {
    name: "Sylhet, Bangladesh",
    nameBn: "সিলেট, বাংলাদেশ",
    city: "Sylhet",
    country: "Bangladesh",
    lat: 24.8949,
    lng: 91.8687,
  },
  rajshahi: {
    name: "Rajshahi, Bangladesh",
    nameBn: "রাজশাহী, বাংলাদেশ",
    city: "Rajshahi",
    country: "Bangladesh",
    lat: 24.3745,
    lng: 88.6042,
  },
  khulna: {
    name: "Khulna, Bangladesh",
    nameBn: "খুলনা, বাংলাদেশ",
    city: "Khulna",
    country: "Bangladesh",
    lat: 22.8456,
    lng: 89.5403,
  },
  barishal: {
    name: "Barishal, Bangladesh",
    nameBn: "বরিশাল, বাংলাদেশ",
    city: "Barishal",
    country: "Bangladesh",
    lat: 22.701,
    lng: 90.3535,
  },
  rangpur: {
    name: "Rangpur, Bangladesh",
    nameBn: "রংপুর, বাংলাদেশ",
    city: "Rangpur",
    country: "Bangladesh",
    lat: 25.7439,
    lng: 89.2752,
  },
  mymensingh: {
    name: "Mymensingh, Bangladesh",
    nameBn: "ময়মনসিংহ, বাংলাদেশ",
    city: "Mymensingh",
    country: "Bangladesh",
    lat: 24.7471,
    lng: 90.4203,
  },
  comilla: {
    name: "Cumilla, Bangladesh",
    nameBn: "কুমিল্লা, বাংলাদেশ",
    city: "Cumilla",
    country: "Bangladesh",
    lat: 23.4607,
    lng: 91.1809,
  },
  makkah: {
    name: "Makkah, Saudi Arabia",
    nameBn: "মক্কা, সৌদি আরব",
    city: "Makkah",
    country: "Saudi Arabia",
    lat: 21.4225,
    lng: 39.8262,
  },
  madinah: {
    name: "Madinah, Saudi Arabia",
    nameBn: "মদিনা, সৌদি আরব",
    city: "Madinah",
    country: "Saudi Arabia",
    lat: 24.4672,
    lng: 39.6111,
  },
  london: {
    name: "London, UK",
    nameBn: "লন্ডন, যুক্তরাজ্য",
    city: "London",
    country: "United Kingdom",
    lat: 51.5072,
    lng: -0.1276,
  },
};

function getCalculationParams(settings: PrayerSettings): CalculationParameters {
  let params: CalculationParameters;
  switch (settings.method) {
    case "MuslimWorldLeague":
      params = CalculationMethod.MuslimWorldLeague();
      break;
    case "UmmAlQura":
      params = CalculationMethod.UmmAlQura();
      break;
    case "NorthAmerica":
      params = CalculationMethod.NorthAmerica();
      break;
    case "Egyptian":
      params = CalculationMethod.Egyptian();
      break;
    case "Singapore":
      params = CalculationMethod.Singapore();
      break;
    case "Karachi":
    default:
      params = CalculationMethod.Karachi();
      break;
  }

  params.madhab = settings.madhab === "Shafi" ? Madhab.Shafi : Madhab.Hanafi;

  switch (settings.highLatitude) {
    case "SeventhOfTheNight":
      params.highLatitudeRule = HighLatitudeRule.SeventhOfTheNight;
      break;
    case "TwilightAngle":
      params.highLatitudeRule = HighLatitudeRule.TwilightAngle;
      break;
    case "MiddleOfTheNight":
    default:
      params.highLatitudeRule = HighLatitudeRule.MiddleOfTheNight;
      break;
  }

  return params;
}

export interface CalculatedPrayers {
  Fajr: Date;
  Sunrise: Date;
  Dhuhr: Date;
  Asr: Date;
  Maghrib: Date;
  Isha: Date;
}

export function calculatePrayerTimes(
  lat: number,
  lng: number,
  date: Date,
  settings: PrayerSettings
): CalculatedPrayers {
  const coords = new Coordinates(lat, lng);
  const params = getCalculationParams(settings);
  const pt = new PrayerTimes(coords, date, params);
  return {
    Fajr: pt.fajr,
    Sunrise: pt.sunrise,
    Dhuhr: pt.dhuhr,
    Asr: pt.asr,
    Maghrib: pt.maghrib,
    Isha: pt.isha,
  };
}

export type PrayerName = "Fajr" | "Sunrise" | "Dhuhr" | "Asr" | "Maghrib" | "Isha";

export function getNextPrayerInfo(
  lat: number,
  lng: number,
  now: Date,
  settings: PrayerSettings
): {
  current: PrayerName | null;
  next: PrayerName;
  nextTime: Date;
  remainingMs: number;
  todayTimes: CalculatedPrayers;
} {
  const todayTimes = calculatePrayerTimes(lat, lng, now, settings);
  const order: PrayerName[] = ["Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha"];

  let current: PrayerName | null = null;
  for (let i = order.length - 1; i >= 0; i--) {
    const key = order[i];
    if (now.getTime() >= todayTimes[key].getTime()) {
      current = key;
      break;
    }
  }

  // Next obligatory prayer (skipping Sunrise if before Fajr, or include all)
  const prayerOrder: PrayerName[] = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
  for (const key of prayerOrder) {
    if (todayTimes[key].getTime() > now.getTime()) {
      return {
        current,
        next: key,
        nextTime: todayTimes[key],
        remainingMs: todayTimes[key].getTime() - now.getTime(),
        todayTimes,
      };
    }
  }

  // After Isha -> tomorrow's Fajr
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowTimes = calculatePrayerTimes(lat, lng, tomorrow, settings);
  return {
    current: "Isha",
    next: "Fajr",
    nextTime: tomorrowTimes.Fajr,
    remainingMs: tomorrowTimes.Fajr.getTime() - now.getTime(),
    todayTimes,
  };
}

export function calculateQiblaDirection(lat: number, lng: number): {
  bearing: number;
  distanceKm: number;
} {
  const bearing = Qibla(new Coordinates(lat, lng));
  const R = 6371;
  const dLat = ((KAABA_COORDS.lat - lat) * Math.PI) / 180;
  const dLng = ((KAABA_COORDS.lng - lng) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat * Math.PI) / 180) *
      Math.cos((KAABA_COORDS.lat * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return {
    bearing: Math.round(bearing * 10) / 10,
    distanceKm: Math.round(R * c),
  };
}

export function formatTime(date: Date, lang: "bn" | "en"): string {
  return date.toLocaleTimeString(lang === "bn" ? "bn-BD" : "en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export function formatCountdown(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return [h, m, s].map((v) => String(v).padStart(2, "0")).join(":");
}

export function getHijriDateString(date: Date, lang: "bn" | "en"): string {
  try {
    const locale = lang === "bn" ? "bn-BD-u-ca-islamic-umalqura" : "en-US-u-ca-islamic-umalqura";
    return new Intl.DateTimeFormat(locale, {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date);
  } catch {
    return new Intl.DateTimeFormat("en-US-u-ca-islamic", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date);
  }
}

export function getGregorianDateString(date: Date, lang: "bn" | "en"): string {
  return new Intl.DateTimeFormat(lang === "bn" ? "bn-BD" : "en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}
