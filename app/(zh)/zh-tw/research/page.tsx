import {pageAlternates} from "../../../localization/locales";
import type { Metadata } from "next";
import ResearchIndex from "../../../components/ResearchIndex";

export const metadata: Metadata = {
  title: "研究導覽 | Proxy Society",
  description: "探索 Proxy Society 關於人類意圖、AI 代理人、委託式在場、建築空間及社會滲透性的研究。",
  alternates: pageAlternates("/research","zh-TW")
};

export default function TraditionalChineseResearchPage() {
  return <ResearchIndex locale="zh-TW" />;
}
