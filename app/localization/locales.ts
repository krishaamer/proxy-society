import {completedTranslations} from "./availability.generated";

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
] as const;

export const languageNames = Object.fromEntries(languagePlan.map(([code,name])=>[code,name])) as Record<ActiveLocale,string>;
export const htmlLanguages = Object.fromEntries(languagePlan.map(([code])=>[code,code==="zh-TW"?"zh-Hant-TW":code])) as Record<ActiveLocale,string>;
export const openGraphLanguages:Record<ActiveLocale,string>={
 bg:"bg_BG",hr:"hr_HR",cs:"cs_CZ",da:"da_DK",nl:"nl_NL",en:"en_US",et:"et_EE",fi:"fi_FI",fr:"fr_FR",de:"de_DE",el:"el_GR",hu:"hu_HU",ga:"ga_IE",it:"it_IT",lv:"lv_LV",lt:"lt_LT",mt:"mt_MT",pl:"pl_PL",pt:"pt_PT",ro:"ro_RO",sk:"sk_SK",sl:"sl_SI",es:"es_ES",sv:"sv_SE",ja:"ja_JP",ko:"ko_KR",uk:"uk_UA","zh-TW":"zh_TW",
};
export function isActiveLocale(value:string):value is ActiveLocale{return activeLocales.includes(value as ActiveLocale);}
export function localeFromHtml(value:string):ActiveLocale{return value==="zh-Hant-TW"?"zh-TW":isActiveLocale(value)?value:"en";}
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

export function localesForPath(path: string): ActiveLocale[] {
  const canonical = canonicalPath(path);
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
    canonical: "https://proxysociety.org" + localePath(locale,path),
    languages: Object.fromEntries([
      ...localesForPath(path).map(code=>[htmlLanguages[code],"https://proxysociety.org"+localePath(code,path)]),
      ["x-default","https://proxysociety.org"+canonicalPath(path)],
    ]),
  };
}
