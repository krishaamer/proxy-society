import {metadata as sourceMetadata} from "../../../(en)/architecture/page";
import {requireLocale,localizedMetadata} from "../../../localization/metadata";
import EnglishPage from "../../../(en)/architecture/page";
import {localizedTree} from "../../../localization/render";
import {getCatalog} from "../../../localization/catalogs";
type Props={params:Promise<{locale:string}>};
export async function generateMetadata({params}:Props){const locale=requireLocale((await params).locale);return localizedMetadata(locale,"/architecture",sourceMetadata,"architecture");}
export default async function Page({params}:Props){const locale=requireLocale((await params).locale);
 return localizedTree(EnglishPage(),locale,getCatalog(locale,"architecture"));
}
