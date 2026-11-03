import {metadata as sourceMetadata} from "../../(en)/page";
import {requireLocale,localizedMetadata} from "../../localization/metadata";
import Content from "../../components/SitePage";
import {englishContent} from "../../site-content";
type Props={params:Promise<{locale:string}>};
export async function generateMetadata({params}:Props){const locale=requireLocale((await params).locale);return localizedMetadata(locale,"/",sourceMetadata,"home");}
export default async function Page({params}:Props){const locale=requireLocale((await params).locale);
 return <Content content={englishContent} locale={locale}/>;
}
