import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Hind_Siliguri, Scheherazade_New } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/components/providers/AppProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { ReportModal } from "@/components/common/ReportModal";
import { InstallPrompt } from "@/components/common/InstallPrompt";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION, OG_IMAGE, siteJsonLd } from "@/lib/seo";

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
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | AmarDeen (আমার দ্বীন)",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "AmarDeen",
    "আমার দ্বীন",
    "নামাজের সময়",
    "নামাজের সময়সূচি",
    "আজকের নামাজের সময়",
    "Prayer Times Bangladesh",
    "Dhaka Namaz Time",
    "ঢাকার নামাজের সময়",
    "বাংলা কুরআন",
    "Bangla Quran",
    "দোয়া",
    "Hisn al Muslim Bangla",
    "হাদিস",
    "যাকাত ক্যালকুলেটর",
    "Zakat Calculator Bangladesh",
    "কিবলা",
    "Qibla Finder",
    "রমজান",
    "ইসলামিক ক্যালেন্ডার",
    "আল্লাহর ৯৯ নাম",
    "যিকির",
  ],
  applicationName: SITE_NAME,
  authors: [{ name: "AmarDeen" }],
  creator: "AmarDeen",
  publisher: "AmarDeen",
  category: "Islamic",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    type: "website",
    locale: "bn_BD",
    alternateLocale: ["en_US"],
    siteName: SITE_NAME,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE.url],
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
        <JsonLd data={siteJsonLd()} />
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
