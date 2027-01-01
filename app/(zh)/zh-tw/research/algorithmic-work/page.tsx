import type {Metadata} from "next";
import AlgorithmicWorkArticle from "../../../../components/AlgorithmicWorkArticle";
import {algorithmicWorkMetadata} from "../../../../localization/algorithmic-work";

export const metadata: Metadata = algorithmicWorkMetadata("zh-TW");

export default function AlgorithmicWorkZhTwPage() {
  return <AlgorithmicWorkArticle locale="zh-TW" />;
}
