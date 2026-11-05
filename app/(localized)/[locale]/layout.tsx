import RootFrame,{rootMetadata,rootViewport} from "../../localization/RootFrame";
import {activeLocales} from "../../localization/locales";
import {requireLocale} from "../../localization/metadata";
export const viewport=rootViewport;
export const dynamicParams=false;
export function generateStaticParams(){return activeLocales.filter(locale=>locale!=="en"&&locale!=="zh-TW").map(locale=>({locale:locale.toLowerCase()}));}
export async function generateMetadata({params}:{params:Promise<{locale:string}>}){return rootMetadata(requireLocale((await params).locale));}
export default async function Layout({children,params}:{children:React.ReactNode;params:Promise<{locale:string}>}){
 return <RootFrame locale={requireLocale((await params).locale)}>{children}</RootFrame>;
}
