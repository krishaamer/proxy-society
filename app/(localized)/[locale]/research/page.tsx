import {metadata as sourceMetadata} from "../../../(en)/research/page";
import {requireLocale,localizedMetadata} from "../../../localization/metadata";
import Content from "../../../components/ResearchIndex";
type Props={params:Promise<{locale:string}>};
export async function generateMetadata({params}:Props){const locale=requireLocale((await params).locale);return localizedMetadata(locale,"/research",sourceMetadata,"research");}
export default async function Page({params}:Props){const locale=requireLocale((await params).locale);
 return <Content locale={locale}/>;
}
