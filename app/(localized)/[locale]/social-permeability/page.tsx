import type {Metadata} from "next";
import EnglishPage from "../../../(en)/social-permeability/page";
import {localizedTree} from "../../../localization/render";
import {pageAlternates} from "../../../localization/locales";
import catalog from "../../../localization/et/permeability.json";
export const metadata:Metadata={title:'Sotsiaalne läbitavus',description:'Uurime ruume ja olukordi, kus võõraste inimeste tähenduslikud kohtumised saavad võimalikuks.',alternates:pageAlternates("/social-permeability","et")};
export default function Page(){return localizedTree(EnglishPage(),"et",catalog);}
