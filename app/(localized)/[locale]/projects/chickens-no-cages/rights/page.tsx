import {metadata as sourceMetadata} from "../../../../../(en)/projects/chickens-no-cages/rights/page";
import {requireLocale,localizedMetadata} from "../../../../../localization/metadata";
import Content from "../../../../../components/ChickenLegalNotice";
type Props={params:Promise<{locale:string}>};
export async function generateMetadata({params}:Props){const locale=requireLocale((await params).locale);return localizedMetadata(locale,"/projects/chickens-no-cages/rights",sourceMetadata,"civic");}
export default async function Page({params}:Props){const locale=requireLocale((await params).locale);
 return <Content locale={locale}/>;
}
