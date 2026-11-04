import {metadata as sourceMetadata} from "../../../(en)/human-intent/page";
import {requireLocale,localizedMetadata} from "../../../localization/metadata";
import EnglishPage from "../../../(en)/human-intent/page";
import {localizedTree} from "../../../localization/render";
import {getCatalog} from "../../../localization/catalogs";
type Props={params:Promise<{locale:string}>};
export async function generateMetadata({params}:Props){const locale=requireLocale((await params).locale);return localizedMetadata(locale,"/human-intent",sourceMetadata,"intent");}
export default async function Page({params}:Props){const locale=requireLocale((await params).locale);
 return localizedTree(EnglishPage(),locale,getCatalog(locale,"intent"));
}
