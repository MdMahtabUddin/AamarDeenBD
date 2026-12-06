import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Hind_Siliguri, Scheherazade_New } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/components/providers/AppProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { ReportModal } from "@/components/common/ReportModal";
import { InstallPrompt } from "@/components/common/InstallPrompt";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  preload: false,
});

const bengali = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bengali",
  display: "swap",
});

const arabic = Scheherazade_New({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-arabic",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "AmarDeen (আমার দ্বীন) — আপনার প্রতিদিনের দ্বীনি সঙ্গী",
    template: "%s | AmarDeen (আমার দ্বীন)",
  },
  description:
    "বাংলাদেশ ও বিশ্বের মুসলিমদের জন্য আধুনিক ইসলামিক ওয়েব প্ল্যাটফর্ম — নামাজের সময়সূচি, আল-কুরআন, সহীহ দোয়া ও হাদিস, যিকির, কিবলা, যাকাত ক্যালকুলেটর ও রমজান সঙ্গী।",
  keywords: [
    "AmarDeen",
    "আমার দ্বীন",
    "Prayer Times Bangladesh",
    "Dhaka Namaz Time",
    "Bangla Quran",
    "Hisn al Muslim Bangla",
    "Zakat Calculator Bangladesh",
    "Qibla Finder",
  ],
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "AmarDeen (আমার দ্বীন) — Your Daily Islamic Companion",
    description:
      "নামাজের সময়সূচি, কুরআন, দোয়া, হাদিস, যিকির, কিবলা এবং যাকাত ক্যালকুলেটর — আপনার প্রতিদিনের দ্বীনি সঙ্গী।",
    type: "website",
    locale: "bn_BD",
    alternateLocale: ["en_US"],
    siteName: "AmarDeen",
  },
  twitter: {
    card: "summary_large_image",
    title: "AmarDeen (আমার দ্বীন)",
    description: "Your Daily Islamic Companion — Prayer Times, Quran, Dua, Hadith, Zakat & Qibla",
  },
};

export const viewport: Viewport = {
  themeColor: "#047857",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bn"
      suppressHydrationWarning
      className={`${sans.variable} ${bengali.variable} ${arabic.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://api.alquran.cloud" />
        <link rel="preconnect" href="https://cdn.islamic.network" />
        <link rel="dns-prefetch" href="https://www.hisnmuslim.com" />
      </head>
      <body className="min-h-full flex flex-col islamic-pattern-subtle">
        <AppProvider>
          <Navbar />
          <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
            {children}
          </main>
          <Footer />
          <MobileBottomNav />
          <ReportModal />
          <InstallPrompt />
        </AppProvider>
      </body>
    </html>
  );
}
