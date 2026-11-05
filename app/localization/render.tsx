import { Children, cloneElement, isValidElement, type ReactNode, type ReactElement } from "react";
import { htmlLanguages, localizeHref, type ActiveLocale, type TranslationCatalog } from "./locales";

export function translatedText(value: string, catalog: TranslationCatalog): string {
  const key = value.replace(/\s+/g," ").trim();
  const translation = catalog[key];
  if (translation === undefined) return value;
  return (value.match(/^\s*/)?.[0] || "") + translation + (value.match(/\s*$/)?.[0] || "");
}

/** Isolate names, dates, bill IDs and Latin titles inside Arabic prose. */
function arabicInlineText(value:string):ReactNode {
 if(/[\p{L}\p{N}]/u.test(value)&&!/[\p{Script=Arabic}]/u.test(value))return <bdi dir="ltr">{value}</bdi>;
 const parts=value.split(/([A-Za-z0-9\u00c0-\u024f]+(?:[ .,:;/%_@+\-–/&()[\]'’]+[A-Za-z0-9\u00c0-\u024f]+)*)/g);
 return parts.map((part,index)=>index%2?<bdi dir="ltr" key={index}>{part}</bdi>:part);
}

/** Translate rendered text and accessible labels while preserving markup,
 * event handlers, source data, numbers, identifiers and original citations.
 * Child components with a locale prop render their own scoped catalog.
 */
export function localizedTree(node: ReactNode, locale: ActiveLocale, catalog: TranslationCatalog, navigation=false, inheritedTextAnchor?:string): ReactNode {
  if (locale === "en" || locale === "zh-TW") return node;
  if (typeof node === "string") {
    const translated=translatedText(node,catalog);
    const value=locale==="ar"&&navigation?translated.replace(/[←→]/g,arrow=>arrow==="←"?"→":"←"):translated;
    return locale==="ar"?arabicInlineText(value):value;
  }
  if (Array.isArray(node)) return Children.map(node,child=>localizedTree(child,locale,catalog,navigation,inheritedTextAnchor));
  if (!isValidElement(node)) return node;
  const element = node as ReactElement<Record<string,unknown>>;
  const props: Record<string,unknown> = {};
  const textAnchor=typeof element.props.textAnchor==="string"?element.props.textAnchor:inheritedTextAnchor;
  if ("children" in element.props) {
    const children=element.props.children as ReactNode;
    props.children = ["text","tspan"].includes(String(element.type))&&typeof children==="string"?translatedText(children,catalog):localizedTree(children,locale,catalog,navigation||["a","button"].includes(String(element.type)),textAnchor);
  }
  for (const key of ["alt","aria-label","title","placeholder","label"]) {
    const value = element.props[key];
    if (typeof value === "string") props[key] = translatedText(value,catalog);
  }
  if ("locale" in element.props) props.locale = locale;
  if (element.type === "main") props.lang = htmlLanguages[locale];
  if(locale==="ar") {
    if(element.type==="main")props.dir="rtl";
    if(["coordinate","scenario-index"].includes(String(element.props.className)))props.dir="ltr";
    if(["svg","time","code","pre","kbd"].includes(String(element.type))||["blockquote","cite"].includes(String(element.type))&&typeof element.props.lang==="string"&&element.props.lang!=="ar")props.dir="ltr";
    if(["input","textarea"].includes(String(element.type)))props.dir="auto";
    if(element.type==="text") {
      props.direction="rtl";
      props.unicodeBidi="isolate";
      props.textAnchor=textAnchor==="middle"?"middle":textAnchor==="end"?"start":"end";
      props.letterSpacing=0;
    }
  }
  if (element.type === "text" && element.props["data-fit-width"] && locale!=="ar" && locale!=="hi") {
    const width = Number(element.props["data-fit-width"]);
    const copy = String(props.children ?? "");
    const fontSize = Number(element.props.fontSize ?? 14);
    const letterSpacing = Number(element.props.letterSpacing ?? 0);
    if (copy.length * (fontSize * (/[^\u0000-\u024f\u0370-\u052f]/.test(copy) && (locale === "ja" || locale === "ko" || locale === "zh-CN") ? 1.05 : 0.65) + letterSpacing) > width) {
      props.textLength = width;
      props.lengthAdjust = "spacingAndGlyphs";
    }
  }
  if (Array.isArray(element.props.links)) {
    props.links = element.props.links.map(link => {
      if (typeof link !== "object" || link === null) return link;
      const item = link as Record<string, unknown>;
      return {...item,
        ...(typeof item.label === "string" ? {label:translatedText(item.label,catalog)} : {}),
        ...(typeof item.href === "string" ? {href:localizeHref(item.href,locale)} : {}),
      };
    });
  }
  if (typeof element.props.src === "string" && /^\/proposal\/[^/]+\.svg$/.test(element.props.src)) {
    props.src = element.props.src.replace("/proposal/",`/proposal/${locale.toLowerCase()}/`);
  }
  const href = element.props.href;
  const isLanguageLink = String(element.props.className||"").includes("locale-switch");
  if (typeof href === "string" && !isLanguageLink) {
    props.href = localizeHref(href,locale);
    if (props.href !== href) {
      if (element.props.hrefLang === "en") props.hrefLang = htmlLanguages[locale];
      if (element.props.lang === "en") props.lang = htmlLanguages[locale];
    }
  }
  return cloneElement(element,props);
}

/** Translate copy before interpolation so accessible names and compound labels
 * use the same wording as their visible control. Raw source records stay intact. */
export function translatedObject<T>(value:T,catalog:TranslationCatalog):T {
 if(typeof value==="string")return translatedText(value,catalog) as T;
 if(Array.isArray(value))return value.map(item=>translatedObject(item,catalog)) as T;
 if(value&&typeof value==="object")return Object.fromEntries(Object.entries(value).map(([key,item])=>[key,translatedObject(item,catalog)])) as T;
 return value;
}
