import type {Metadata} from "next";
import {notFound} from "next/navigation";
import ProjectCasePage from "../../../../components/ProjectCasePage";
import {getProject,projectSlugs} from "../../../../projects-data";
import {localesForPath} from "../../../../localization/locales";
import {requireLocale,localizedMetadata} from "../../../../localization/metadata";
type Props={params:Promise<{locale:string;slug:string}>};
export function generateStaticParams({params}:{params:{locale:string}}){const locale=requireLocale(params.locale);return projectSlugs.filter(slug=>localesForPath(`/projects/${slug}`).includes(locale)).map(slug=>({slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {locale:code,slug}=await params;const locale=requireLocale(code);const project=getProject(slug,slug==="missing-work"?locale:"en");
 if(!project)return {};
 return localizedMetadata(locale,`/projects/${slug}`,{title:project.name,description:project.summary},"projects");
}
export default async function Page({params}:Props){const {locale:code,slug}=await params;const locale=requireLocale(code);if(!getProject(slug,"en")||!localesForPath(`/projects/${slug}`).includes(locale))notFound();return <ProjectCasePage locale={locale} slug={slug}/>;}
