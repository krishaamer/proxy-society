import {pageAlternates} from "../../../../../localization/locales";
import type { Metadata } from "next";
import ChickenLegalNotice from "../../../../../components/ChickenLegalNotice";

export const metadata: Metadata = {
  title: "Kanad ilma puurideta: allikad, isikuandmed ja kasutusõigused",
  description: "Kuidas Proxy Society MTÜ käsitleb avalikke Riigikogu sõnavõtte, portreefotosid, isikuandmeid, autoriõigust ja parandustaotlusi.",
  alternates: pageAlternates("/projects/chickens-no-cages/rights","et"),
  openGraph: {
    title: "Allikad ja kasutusõigused | Proxy Society",
    locale: "et_EE",
    url: "https://proxysociety.org/et/projects/chickens-no-cages/rights"
  }
};

export default function ChickensNoCagesRightsEstonianPage() {
  return <ChickenLegalNotice locale="et" />;
}
