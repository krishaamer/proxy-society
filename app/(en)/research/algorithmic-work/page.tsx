import type {Metadata} from "next";
import AlgorithmicWorkArticle from "../../../components/AlgorithmicWorkArticle";
import {algorithmicWorkMetadata} from "../../../localization/algorithmic-work";

export const metadata: Metadata = algorithmicWorkMetadata("en");

export default function AlgorithmicWorkPage() {
  return <AlgorithmicWorkArticle locale="en" />;
}
