export type ActiveLocale = "en" | "et" | "zh-TW";
export type TranslationCatalog = Readonly<Record<string, string>>;

/** A language is selectable only when its actual page translations exist. */
export const activeLocales: readonly ActiveLocale[] = ["en", "et", "zh-TW"];
export const languagePlan = [
  ["bg","български",true], ["hr","hrvatski",true], ["cs","čeština",true],
  ["da","dansk",true], ["nl","Nederlands",true], ["en","English",true],
  ["et","Eesti",true], ["fi","suomi",true], ["fr","français",true],
  ["de","Deutsch",true], ["el","ελληνικά",true], ["hu","magyar",true],
  ["ga","Gaeilge",true], ["it","italiano",true], ["lv","latviešu",true],
  ["lt","lietuvių",true], ["mt","Malti",true], ["pl","polski",true],
  ["pt","português",true], ["ro","română",true], ["sk","slovenčina",true],
  ["sl","slovenščina",true], ["es","español",true], ["sv","svenska",true],
  ["ja","日本語",false], ["ko","한국어",false], ["uk","українська",false],
  ["zh-TW","繁體中文",false],
] as const;

export const languageNames: Record<ActiveLocale,string> = {en:"English",et:"Eesti","zh-TW":"繁體中文"};
export const htmlLanguages: Record<ActiveLocale,string> = {en:"en",et:"et","zh-TW":"zh-Hant-TW"};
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
  return articlePaths.includes(canonical) ? ["en","et"] : [...activeLocales];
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
