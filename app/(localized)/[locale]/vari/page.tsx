import type { Metadata } from "next";
import Content from "../../../components/VariFilmClub";
import {pageAlternates} from "../../../localization/locales";
export const metadata:Metadata={title:'VARI filmiklubi',description:'Vaatame, teeme ja arutame filme, mis sünnivad tehisintellekti abil. Inimese kavatsus, looming ja vastutus jäävad arutelu keskmesse.',alternates:pageAlternates("/vari","et")};
export default function Page(){return <Content locale="et"/>;}
