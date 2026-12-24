import type {Metadata} from "next";
import {algorithmicWorkLocales, openGraphLanguages, pageAlternates, type ActiveLocale, type AlgorithmicWorkLocale} from "../locales";
import en from "./en.json";
import et from "./et.json";
import zhTW from "./zh-TW.json";
import ko from "./ko.json";
import nl from "./nl.json";
import ja from "./ja.json";
import zhCN from "./zh-CN.json";
import fr from "./fr.json";
import de from "./de.json";
import es from "./es.json";
import pt from "./pt.json";
import ar from "./ar.json";

export type AlgorithmicWorkCopy = typeof en;

const copies: Record<AlgorithmicWorkLocale, AlgorithmicWorkCopy> = {
  en,
  et,
  "zh-TW": zhTW,
  ko,
  nl,
  ja,
  "zh-CN": zhCN,
  fr,
  de,
  es,
  pt,
  ar,
};

export function isAlgorithmicWorkLocale(locale: ActiveLocale): locale is AlgorithmicWorkLocale {
  return (algorithmicWorkLocales as readonly string[]).includes(locale);
}

export function getAlgorithmicWorkCopy(locale: ActiveLocale): AlgorithmicWorkCopy {
  return isAlgorithmicWorkLocale(locale) ? copies[locale] : copies.en;
}

export function algorithmicWorkMetadata(locale: AlgorithmicWorkLocale): Metadata {
  const path = "/research/algorithmic-work";
  const copy = copies[locale];
  const alternates = pageAlternates(path, locale);
  return {
    title: copy.meta.title,
    description: copy.meta.description,
    alternates,
    openGraph: {
      title: `${copy.meta.title} | Proxy Society`,
      description: copy.meta.description,
      url: alternates.canonical,
      siteName: "Proxy Society",
      type: "article",
      locale: openGraphLanguages[locale],
      publishedTime: "2026-12-23",
      modifiedTime: "2026-12-24",
    },
    twitter: {
      card: "summary_large_image",
      title: `${copy.meta.title} | Proxy Society`,
      description: copy.meta.description,
    },
  };
}
