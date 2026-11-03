import {metadata as sourceMetadata} from "../../../(en)/vari/page";
import {requireLocale,localizedMetadata} from "../../../localization/metadata";
import Content from "../../../components/VariFilmClub";
type Props={params:Promise<{locale:string}>};
export async function generateMetadata({params}:Props){const locale=requireLocale((await params).locale);return localizedMetadata(locale,"/vari",sourceMetadata,"vari");}
export default async function Page({params}:Props){const locale=requireLocale((await params).locale);
 return <Content locale={locale}/>;
}
