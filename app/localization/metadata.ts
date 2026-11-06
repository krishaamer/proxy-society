import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {getCatalog,type CatalogScope} from "./catalogs";
import {translatedText} from "./render";
import {localeFromPath,openGraphLanguages,pageAlternates,type ActiveLocale} from "./locales";
import etMetadata from "./metadata.et.json";

export function requireLocale(value:string):ActiveLocale {
 const locale=localeFromPath(value);
 if(!locale||locale==="en"||locale==="zh-TW")notFound();
 return locale;
}
export function localizedMetadata(locale:ActiveLocale,path:string,source:Metadata,scope:CatalogScope):Metadata {
 const catalog=getCatalog(locale,scope);
 const override=locale==="et"?(etMetadata as Record<string,{title:string;description:string}>)[path]:undefined;
 const title=override?.title??translatedText(typeof source.title==="string"?source.title:"Proxy Society",catalog);
 const description=override?.description??translatedText(source.description??"",catalog);
 return {title:title.includes("Proxy Society")?{absolute:title}:title,description,alternates:pageAlternates(path,locale),
  openGraph:{title,description,url:pageAlternates(path,locale).canonical,siteName:"Proxy Society",type:"website",locale:openGraphLanguages[locale]},
  twitter:{card:"summary_large_image",title,description},
 };
}
