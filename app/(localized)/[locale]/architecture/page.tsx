import type {Metadata} from "next";
import EnglishPage from "../../../(en)/architecture/page";
import {localizedTree} from "../../../localization/render";
import {pageAlternates} from "../../../localization/locales";
import catalog from "../../../localization/et/architecture.json";
export const metadata:Metadata={title:'Delegeeritud kohalolu arhitektuur',description:'Kuidas muutuvad hooned, läved ja avalik ruum, kui meie eest tegutsevad AI esindajad?',alternates:pageAlternates("/architecture","et")};
export default function Page(){return localizedTree(EnglishPage(),"et",catalog);}
