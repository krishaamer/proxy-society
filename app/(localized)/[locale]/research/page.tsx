import type { Metadata } from "next";
import Content from "../../../components/ResearchIndex";
import {pageAlternates} from "../../../localization/locales";
export const metadata:Metadata={title:'Uurimistöö',description:'Inimese tahe, AI esindajad, ühine ruum ja kohalolu: Proxy Society uurimissuunad.',alternates:pageAlternates("/research","et")};
export default function Page(){return <Content locale="et"/>;}
