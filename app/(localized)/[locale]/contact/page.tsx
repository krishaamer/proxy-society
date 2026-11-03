import type { Metadata } from "next";
import Content from "../../../components/ContactPage";
import {pageAlternates} from "../../../localization/locales";
export const metadata:Metadata={title:'Kontakt',description:'Kirjuta Proxy Societyle uurimistöö, koostöö, filmide või ühiste küsimuste asjus.',alternates:pageAlternates("/contact","et")};
export default function Page(){return <Content locale="et"/>;}
