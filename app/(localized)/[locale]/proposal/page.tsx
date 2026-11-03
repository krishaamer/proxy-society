import type {Metadata} from "next";
import EnglishPage from "../../../(en)/proposal/page";
import {localizedTree} from "../../../localization/render";
import {pageAlternates} from "../../../localization/locales";
import catalog from "../../../localization/et/proposal.json";
export const metadata:Metadata={title:'Kohalolu arhitektuur',description:'Arhitektuurse uurimuse ettepanek: mis teeb ise kohal olemise väärtuslikuks ja kuidas saab ruum seda toetada?',alternates:pageAlternates("/proposal","et")};
export default function Page(){return localizedTree(EnglishPage(),"et",catalog);}
