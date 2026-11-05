import "server-only";
import {compiledCatalogs} from "./catalogs.generated";
import zhCommon from "./zh-common.json";
import civicUpdate from "./civic-update.json";
import type {ActiveLocale,TranslationCatalog} from "./locales";
import et_home from "./et/home.json";
import et_projects from "./et/projects.json";
import et_contact from "./et/contact.json";
import et_research from "./et/research.json";
import et_etiquette from "./et/etiquette.json";
import et_lineage from "./et/lineage.json";
import et_vari from "./et/vari.json";
import et_intent from "./et/intent.json";
import et_architecture from "./et/architecture.json";
import et_proposal from "./et/proposal.json";
import et_permeability from "./et/permeability.json";
import et_common from "./et/common.json";
export type CatalogScope = "common" | "civic" | "home" | "projects" | "contact" | "research" | "etiquette" | "lineage" | "vari" | "intent" | "architecture" | "proposal" | "permeability";
const et:Record<string,TranslationCatalog> = {"home":et_home,"projects":et_projects,"contact":et_contact,"research":et_research,"etiquette":et_etiquette,"lineage":et_lineage,"vari":et_vari,"intent":et_intent,"architecture":et_architecture,"proposal":et_proposal,"permeability":et_permeability,"common":et_common};
const cache=new Map<string,TranslationCatalog>();
export function getCatalog(locale:ActiveLocale,scope:CatalogScope):TranslationCatalog{
 if(locale==="en")return {};
 if(locale==="zh-TW")return {...zhCommon,...civicUpdate[locale]};
 const key=locale+":"+scope;
 const cached=cache.get(key);if(cached)return cached;
 const all=locale==="et"?et:compiledCatalogs[locale];
 if(!all)throw new Error("No completed translation catalog for "+locale);
 const result={...all.common,...all[scope],...civicUpdate[locale]};cache.set(key,result);return result;
}
