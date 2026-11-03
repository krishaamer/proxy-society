import type { Metadata } from "next";
import Content from "../../../components/ProjectsIndex";
import {pageAlternates} from "../../../localization/locales";
export const metadata:Metadata={title:'Projektid',description:'Proxy Society projektid näitavad, kuidas inimese soov liigub tegudeni ja millised piirid peavad seejuures säilima.',alternates:pageAlternates("/projects","et")};
export default function Page(){return <Content locale="et"/>;}
