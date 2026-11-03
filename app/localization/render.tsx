import { Children, cloneElement, isValidElement, type ReactNode, type ReactElement } from "react";
import { htmlLanguages, localizeHref, type ActiveLocale, type TranslationCatalog } from "./locales";

export function translatedText(value: string, catalog: TranslationCatalog): string {
  const key = value.replace(/\s+/g," ").trim();
  const translation = catalog[key];
  if (translation === undefined) return value;
  return (value.match(/^\s*/)?.[0] || "") + translation + (value.match(/\s*$/)?.[0] || "");
}

/** Translate rendered text and accessible labels while preserving markup,
 * event handlers, source data, numbers, identifiers and original citations.
 * Child components with a locale prop render their own scoped catalog.
 */
export function localizedTree(node: ReactNode, locale: ActiveLocale, catalog: TranslationCatalog): ReactNode {
  if (locale === "en" || locale === "zh-TW") return node;
  if (typeof node === "string") return translatedText(node,catalog);
  if (Array.isArray(node)) return Children.map(node,child=>localizedTree(child,locale,catalog));
  if (!isValidElement(node)) return node;
  const element = node as ReactElement<Record<string,unknown>>;
  const props: Record<string,unknown> = {};
  if ("children" in element.props) props.children = localizedTree(element.props.children as ReactNode,locale,catalog);
  for (const key of ["alt","aria-label","title","placeholder","label"]) {
    const value = element.props[key];
    if (typeof value === "string") props[key] = translatedText(value,catalog);
  }
  if ("locale" in element.props) props.locale = locale;
  if (element.type === "main") props.lang = htmlLanguages[locale];
  if (element.type === "text" && element.props["data-fit-width"]) {
    const width = Number(element.props["data-fit-width"]);
    const copy = String(props.children ?? "");
    const fontSize = Number(element.props.fontSize ?? 14);
    const letterSpacing = Number(element.props.letterSpacing ?? 0);
    if (copy.length * (fontSize * (/[^\u0000-\u024f\u0370-\u052f]/.test(copy) && (locale === "ja" || locale === "ko") ? 1.05 : 0.65) + letterSpacing) > width) {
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
    props.src = element.props.src.replace("/proposal/",`/proposal/${locale}/`);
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
