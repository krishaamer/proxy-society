import type {Metadata} from "next";
import {notFound} from "next/navigation";
import AlgorithmicWorkArticle from "../../../../components/AlgorithmicWorkArticle";
import {localesForPath} from "../../../../localization/locales";
import {requireLocale} from "../../../../localization/metadata";
import {algorithmicWorkMetadata, isAlgorithmicWorkLocale} from "../../../../localization/algorithmic-work";

export const dynamicParams = false;

type Props = {params: Promise<{locale: string; slug: string}>};

export function generateStaticParams({params}: {params: {locale: string}}) {
  const locale = requireLocale(params.locale);
  return localesForPath("/research/algorithmic-work").includes(locale)
    ? [{slug: "algorithmic-work"}]
    : [];
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale: code, slug} = await params;
  const locale = requireLocale(code);
  if (slug !== "algorithmic-work" || !isAlgorithmicWorkLocale(locale)) return {};
  return algorithmicWorkMetadata(locale);
}

export default async function LocalizedResearchArticlePage({params}: Props) {
  const {locale: code, slug} = await params;
  const locale = requireLocale(code);
  if (slug !== "algorithmic-work" || !isAlgorithmicWorkLocale(locale)) notFound();
  return <AlgorithmicWorkArticle locale={locale} />;
}
