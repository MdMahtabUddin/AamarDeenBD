import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "খুঁজুন (Search)",
  description:
    "AmarDeen-এ কুরআন, দোয়া, হাদিস ও ইসলামিক প্রশ্ন খুঁজুন।",
  path: "/search",
  index: false,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
