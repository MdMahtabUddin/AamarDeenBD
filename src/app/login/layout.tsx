import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "লগইন (Login)",
  description:
    "AmarDeen-এ লগইন করুন বা নতুন অ্যাকাউন্ট খুলুন।",
  path: "/login",
  index: false,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
