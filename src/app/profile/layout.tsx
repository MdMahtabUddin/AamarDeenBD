import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "প্রোফাইল (Profile)",
  description:
    "আপনার AmarDeen প্রোফাইল ও অগ্রগতি।",
  path: "/profile",
  index: false,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
