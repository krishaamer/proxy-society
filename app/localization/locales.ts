import {completedTranslations} from "./availability.generated";

/** Public HTTPS origin; Vercel redirects the apex domain to this host. */
export const SITE_ORIGIN = "https://www.proxysociety.org";

export type ActiveLocale = typeof languagePlan[number][0];
export type SourceLocale = "en" | "et" | "zh-TW";
export function sourceLocale(locale:ActiveLocale):SourceLocale{return locale==="et"||locale==="zh-TW"?locale:"en";}
export function contentLocale(locale:ActiveLocale):"en"|"zh-TW"{return locale==="zh-TW"?locale:"en";}
export type TranslationCatalog = Readonly<Record<string, string>>;

/** A language is selectable only when its actual page translations exist. */
export const activeLocales: readonly ActiveLocale[] = ["en", "et", "zh-TW", ...completedTranslations];
export const languagePlan = [
  ["bg","Български",true], ["hr","Hrvatski",true], ["cs","Čeština",true],
  ["da","Dansk",true], ["nl","Nederlands",true], ["en","English",true],
  ["et","Eesti",true], ["fi","Suomi",true], ["fr","Français",true],
  ["de","Deutsch",true], ["el","Ελληνικά",true], ["hu","Magyar",true],
  ["ga","Gaeilge",true], ["it","Italiano",true], ["lv","Latviešu",true],
  ["lt","Lietuvių",true], ["mt","Malti",true], ["pl","Polski",true],
  ["pt","Português",true], ["ro","Română",true], ["sk","Slovenčina",true],
  ["sl","Slovenščina",true], ["es","Español",true], ["sv","Svenska",true],
  ["ja","日本語",false], ["ko","한국어",false], ["uk","Українська",false],
  ["zh-TW","繁體中文",false],
  ["ru","Русский",false], ["nb","Norsk bokmål",false], ["tr","Türkçe",false],
  ["zh-CN","简体中文",false], ["id","Bahasa Indonesia",false], ["vi","Tiếng Việt",false],
  ["ar","العربية",false], ["hi","हिन्दी",false],
  ["pt-BR","Português (Brasil)",false], ["es-419","Español (Latinoamérica)",false],
] as const;

export const languageNames = Object.fromEntries(languagePlan.map(([code,name])=>[code,name])) as Record<ActiveLocale,string>;
export const htmlLanguages = Object.fromEntries(languagePlan.map(([code])=>[code,code==="zh-TW"?"zh-Hant-TW":code==="zh-CN"?"zh-Hans-CN":code])) as Record<ActiveLocale,string>;
export function textDirection(locale:ActiveLocale):"ltr"|"rtl"{return locale==="ar"?"rtl":"ltr";}
export const openGraphLanguages:Record<ActiveLocale,string>={
 bg:"bg_BG",hr:"hr_HR",cs:"cs_CZ",da:"da_DK",nl:"nl_NL",en:"en_US",et:"et_EE",fi:"fi_FI",fr:"fr_FR",de:"de_DE",el:"el_GR",hu:"hu_HU",ga:"ga_IE",it:"it_IT",lv:"lv_LV",lt:"lt_LT",mt:"mt_MT",pl:"pl_PL",pt:"pt_PT",ro:"ro_RO",sk:"sk_SK",sl:"sl_SI",es:"es_ES",sv:"sv_SE",ja:"ja_JP",ko:"ko_KR",uk:"uk_UA","zh-TW":"zh_TW",ru:"ru_RU",nb:"nb_NO",tr:"tr_TR","zh-CN":"zh_CN",id:"id_ID",vi:"vi_VN",ar:"ar_AR",hi:"hi_IN","pt-BR":"pt_BR","es-419":"es_LA",
};
export function isActiveLocale(value:string):value is ActiveLocale{return activeLocales.includes(value as ActiveLocale);}
export function localeFromPath(value:string):ActiveLocale|undefined{return activeLocales.find(code=>code.toLowerCase()===value.toLowerCase());}
export function localeFromHtml(value:string):ActiveLocale{return activeLocales.find(code=>htmlLanguages[code].toLowerCase()===value.toLowerCase())??"en";}
export const projectPaths = ["ziran","haam-pay","gdpr-agent","haam-jobs","flight-rights","chickens-no-cages","my-voice","keha","humanitys-backlog","swimmable-cities","wifi-ee"].map(slug=>`/projects/${slug}`);
export const articlePaths = ["/human-intent","/architecture","/proposal","/social-permeability"];
export const translatedPaths = ["/","/projects","/research","/contact","/vari",...projectPaths,...articlePaths,"/projects/chickens-no-cages/rights"];

export function canonicalPath(path: string): string {
  const prefixes = languagePlan.filter(([code])=>code!=="en").map(([code])=>code.toLowerCase());
  const result = prefixes.includes(path.split("/")[1]?.toLowerCase()) ? path.replace(/^\/[^/]+/,"") : path;
  return result || "/";
}

export function localePath(locale: ActiveLocale, path: string): string {
  const canonical = canonicalPath(path);
  if (locale === "en") return canonical;
  return `/${locale.toLowerCase()}` + (canonical === "/" ? "" : canonical);
}

export const algorithmicWorkLocales = ["en", "et", "zh-TW", "ko", "nl", "ja", "zh-CN", "fr", "de", "es", "pt", "ar"] as const;
export type AlgorithmicWorkLocale = typeof algorithmicWorkLocales[number];

export function localesForPath(path: string): ActiveLocale[] {
  const canonical = canonicalPath(path);
  if (canonical === "/projects/missing-work") return ["en", "et", "zh-TW"];
  if (canonical === "/research/algorithmic-work") return [...algorithmicWorkLocales];
  if (!translatedPaths.includes(canonical)) return ["en"];
  return articlePaths.includes(canonical) ? activeLocales.filter(code=>code!=="zh-TW") : [...activeLocales];
}

export function localizeHref(href: string, locale: ActiveLocale): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const match = href.match(/^([^?#]*)(.*)$/);
  if (!match) return href;
  const path = canonicalPath(match[1]);
  return localesForPath(path).includes(locale) ? localePath(locale,path)+match[2] : href;
}

export function pageAlternates(path: string, locale: ActiveLocale) {
  return {
    canonical: SITE_ORIGIN + localePath(locale,path),
    languages: Object.fromEntries([
      ...localesForPath(path).map(code=>[htmlLanguages[code],SITE_ORIGIN+localePath(code,path)]),
      ["x-default",SITE_ORIGIN+canonicalPath(path)],
    ]),
  };
}
