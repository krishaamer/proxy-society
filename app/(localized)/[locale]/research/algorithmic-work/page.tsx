import type {Metadata} from "next";
import {notFound} from "next/navigation";
import AlgorithmicWorkArticle from "../../../../components/AlgorithmicWorkArticle";
import {requireLocale} from "../../../../localization/metadata";
import {algorithmicWorkMetadata, isAlgorithmicWorkLocale} from "../../../../localization/algorithmic-work";

type Props = {params: Promise<{locale: string}>};

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const locale = requireLocale((await params).locale);
  if (!isAlgorithmicWorkLocale(locale)) return {};
  return algorithmicWorkMetadata(locale);
}

export default async function LocalizedAlgorithmicWorkPage({params}: Props) {
  const locale = requireLocale((await params).locale);
  if (!isAlgorithmicWorkLocale(locale)) notFound();
  return <AlgorithmicWorkArticle locale={locale} />;
}
