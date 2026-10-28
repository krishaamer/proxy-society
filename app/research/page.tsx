import type { Metadata } from "next";
import ResearchIndex from "../components/ResearchIndex";

export const metadata: Metadata = {
  title: "Research | Proxy Society",
  description: "Explore Proxy Society research on human intent, delegated presence, architecture and social permeability.",
  alternates: {
    canonical: "https://proxysociety.org/research",
    languages: { en: "https://proxysociety.org/research", "zh-Hant-TW": "https://proxysociety.org/zh-tw/research" }
  }
};

export default function ResearchPage() {
  return <ResearchIndex locale="en" />;
}
