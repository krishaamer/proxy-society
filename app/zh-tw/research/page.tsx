import type { Metadata } from "next";
import ResearchIndex from "../../components/ResearchIndex";

export const metadata: Metadata = {
  title: "研究導覽 | Proxy Society",
  description: "探索 Proxy Society 關於人類意圖、AI 代理人、委託式在場、建築空間及社會滲透性的研究。",
  alternates: {
    canonical: "https://proxysociety.org/zh-tw/research",
    languages: { en: "https://proxysociety.org/research", "zh-Hant-TW": "https://proxysociety.org/zh-tw/research" }
  }
};

export default function TraditionalChineseResearchPage() {
  return <ResearchIndex locale="zh-TW" />;
}
