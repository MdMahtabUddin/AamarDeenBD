import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AmarDeen (আমার দ্বীন) — Your Daily Islamic Companion",
    short_name: "AmarDeen",
    description:
      "আপনার প্রতিদিনের দ্বীনি সঙ্গী — Prayer Times, Quran, Dua, Hadith, Dhikr, Qibla & Zakat Calculator.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7faf8",
    theme_color: "#047857",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
