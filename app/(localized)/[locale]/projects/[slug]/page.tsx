import type {Metadata} from "next";
import {notFound} from "next/navigation";
import ProjectCasePage from "../../../../components/ProjectCasePage";
import {getProject,projectSlugs} from "../../../../projects-data";
import {translatedText} from "../../../../localization/render";
import {pageAlternates} from "../../../../localization/locales";
import catalog from "../../../../localization/et/projects.json";
export function generateStaticParams(){return projectSlugs.map(slug=>({slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const p=getProject(slug,"en");if(!p)return {};return {title:translatedText(p.name,catalog),description:translatedText(p.summary,catalog),alternates:pageAlternates(`/projects/${slug}`,"et")};}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;if(!getProject(slug,"en"))notFound();return <ProjectCasePage locale="et" slug={slug}/>;}
