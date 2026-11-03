import {pageAlternates} from "../../../../localization/locales";
import type { Metadata } from "next";
import ChickenLegalNotice from "../../../../components/ChickenLegalNotice";

export const metadata: Metadata = {
  title: "Chickens, No Cages: Sources, Privacy & Image Rights",
  description: "Data protection, photo licences, copyright, public sources and correction rights for the parliamentary outreach tracker.",
  alternates: pageAlternates("/projects/chickens-no-cages/rights","en")
};

export default function ChickensRightsPage() {
  return <ChickenLegalNotice locale="en" />;
}
