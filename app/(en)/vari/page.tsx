import {pageAlternates} from "../../localization/locales";
import type { Metadata } from "next";
import VariFilmClub from "../../components/VariFilmClub";

export const metadata: Metadata = {
  title: "VARI Film Club | Cinema, AI & Authorship",
  description: "VARI is an experimental film club by Proxy Society. Watch, make and question cinema in the age of AI, with conversations between Estonia, Taiwan, Korea and beyond.",
  alternates: pageAlternates("/vari","en"),
  openGraph: {
    title: "VARI Film Club | By Proxy Society",
    description: "Cinema is made of shadows. What happens when the shadows can be generated?",
    url: pageAlternates("/vari","en").canonical,
    siteName: "Proxy Society",
    type: "website",
  },
};

export default function VariPage() {
  return <VariFilmClub locale="en" />;
}
