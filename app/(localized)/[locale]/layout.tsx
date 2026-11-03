import { notFound } from "next/navigation";
import RootFrame, {rootMetadata,rootViewport} from "../../localization/RootFrame";
export const metadata = rootMetadata("et");
export const viewport = rootViewport;
export const dynamicParams = false;
export function generateStaticParams(){return [{locale:"et"}];}
export default async function Layout({children,params}:{children:React.ReactNode;params:Promise<{locale:string}>}){
  if((await params).locale!=="et") notFound();
  return <RootFrame locale="et">{children}</RootFrame>;
}
