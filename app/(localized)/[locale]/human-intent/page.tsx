import type {Metadata} from "next";
import EnglishPage from "../../../(en)/human-intent/page";
import {localizedTree} from "../../../localization/render";
import {pageAlternates} from "../../../localization/locales";
import catalog from "../../../localization/et/intent.json";
export const metadata:Metadata={title:'Inimese tahte hoidmine',description:'Kuidas säilib inimese tahe, kui anname otsuseid ja tegevusi üle AI-le, organisatsioonidele ja institutsioonidele?',alternates:pageAlternates("/human-intent","et")};
export default function Page(){return localizedTree(EnglishPage(),"et",catalog);}
