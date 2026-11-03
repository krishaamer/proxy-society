import type { Metadata } from "next";
import SitePage from "../../components/SitePage";
import {englishContent} from "../../site-content";
import {pageAlternates} from "../../localization/locales";
export const metadata:Metadata={title:"Proxy Society | AI head tavad",description:"Uurime, kuidas säilib inimese tahe ja vastutus, kui tehisintellekt meid esindab.",alternates:pageAlternates("/","et")};
export default function Page(){return <SitePage content={{...englishContent,lang:"et"}}/>;}
