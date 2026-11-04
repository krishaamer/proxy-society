import {pageAlternates} from "../../localization/locales";
import type { Metadata } from "next";
import ResearchIndex from "../../components/ResearchIndex";

export const metadata: Metadata = {
  title: "Research | Proxy Society",
  description: "Explore Proxy Society research on human intent, delegated presence, architecture and social permeability.",
  alternates: pageAlternates("/research","en")
};

export default function ResearchPage() {
  return <ResearchIndex locale="en" />;
}
