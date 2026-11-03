import {metadata as sourceMetadata} from "../../../(en)/projects/page";
import {requireLocale,localizedMetadata} from "../../../localization/metadata";
import Content from "../../../components/ProjectsIndex";
type Props={params:Promise<{locale:string}>};
export async function generateMetadata({params}:Props){const locale=requireLocale((await params).locale);return localizedMetadata(locale,"/projects",sourceMetadata,"projects");}
export default async function Page({params}:Props){const locale=requireLocale((await params).locale);
 return <Content locale={locale}/>;
}
