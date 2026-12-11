import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AmarDeen (আমার দ্বীন) — Your Daily Islamic Companion",
    short_name: "AmarDeen",
    description:
      "আপনার প্রতিদিনের দ্বীনি সঙ্গী — নামাজের সময়, কুরআন, দোয়া, হাদিস, যিকির, কিবলা ও যাকাত ক্যালকুলেটর। Prayer Times, Quran, Dua, Hadith, Dhikr, Qibla & Zakat Calculator.",
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    lang: "bn",
    dir: "ltr",
    categories: ["religion", "education", "lifestyle"],
    background_color: "#f7faf8",
    theme_color: "#047857",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
