import {metadata as sourceMetadata} from "../../../(en)/social-permeability/page";
import {requireLocale,localizedMetadata} from "../../../localization/metadata";
import EnglishPage from "../../../(en)/social-permeability/page";
import {localizedTree} from "../../../localization/render";
import {getCatalog} from "../../../localization/catalogs";
type Props={params:Promise<{locale:string}>};
export async function generateMetadata({params}:Props){const locale=requireLocale((await params).locale);return localizedMetadata(locale,"/social-permeability",sourceMetadata,"permeability");}
export default async function Page({params}:Props){const locale=requireLocale((await params).locale);
 return localizedTree(EnglishPage(),locale,getCatalog(locale,"permeability"));
}
