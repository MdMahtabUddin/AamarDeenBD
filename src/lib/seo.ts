import type { Metadata } from "next";

/**
 * Canonical site URL. The hyphen-less domain is the chosen canonical domain.
 * If the Vercel env var still holds a stale domain (the hyphenated
 * aamar-deen.vercel.app, which 307-redirects here, or the old amardeen.com),
 * it is normalised so sitemap/robots/canonicals can never point at a
 * redirecting host again.
 */
const RAW_SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://aamardeen.vercel.app")
  .trim()
  .replace(/\/+$/, "");

export const SITE_URL =
  RAW_SITE_URL.includes("aamar-deen.vercel.app") || RAW_SITE_URL.includes("amardeen.com")
    ? "https://aamardeen.vercel.app"
    : RAW_SITE_URL;

export const SITE_NAME = "AmarDeen";
export const SITE_NAME_BN = "আমার দ্বীন";
export const SITE_TITLE = "AmarDeen (আমার দ্বীন) — নামাজের সময়, কুরআন, দোয়া ও হাদিস";
export const SITE_DESCRIPTION =
  "আজকের নামাজের সময়সূচি (prayer times Bangladesh), বাংলা অনুবাদসহ আল-কুরআন, সহীহ দোয়া ও হাদিস, যিকির, কিবলা ও যাকাত ক্যালকুলেটর — বাংলাদেশের মুসলিমদের দ্বীনি সঙ্গী।";

export const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "AmarDeen (আমার দ্বীন) — Prayer Times, Quran, Dua, Hadith, Zakat & Qibla",
};

type PageSeo = {
  /** Page title without the "| AmarDeen (আমার দ্বীন)" template suffix. */
  title: string;
  description: string;
  /** Canonical path, e.g. "/prayer-times". */
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  /** Set false for admin/login/profile/search. */
  index?: boolean;
};

/** Full per-page metadata: canonical + OpenGraph + Twitter, all consistent. */
export function pageMetadata({ title, description, path, keywords, type = "website", index = true }: PageSeo): Metadata {
  const ogTitle = `${title} | AmarDeen (আমার দ্বীন)`;
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: false, googleBot: { index: false, follow: false } },
    openGraph: {
      title: ogTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "bn_BD",
      alternateLocale: ["en_US"],
      type,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

export type Crumb = { name: string; path: string };

/** BreadcrumbList JSON-LD. First crumb should be the homepage. */
export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path === "/" ? "" : c.path}`,
    })),
  };
}

export const HOME_CRUMB: Crumb = { name: "AmarDeen (আমার দ্বীন)", path: "/" };

/** Site-wide WebSite + Organization structured data (rendered in root layout). */
export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "AmarDeen (আমার দ্বীন)",
        alternateName: ["আমার দ্বীন", "AamarDeen", "Amar Deen"],
        description: SITE_DESCRIPTION,
        inLanguage: ["bn-BD", "en"],
        publisher: { "@id": `${SITE_URL}/#organization` },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "AmarDeen (আমার দ্বীন)",
        alternateName: "আমার দ্বীন",
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/icon-512.png`,
        description:
          "বাংলাদেশ ও বিশ্বের মুসলিমদের জন্য দ্বিভাষিক (বাংলা/English) ইসলামিক ওয়েব প্ল্যাটফর্ম — নামাজের সময়, কুরআন, দোয়া, হাদিস, যিকির, কিবলা, যাকাত ও রমজান সঙ্গী।",
      },
    ],
  };
}
