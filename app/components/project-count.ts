import { translatedText } from "../localization/render";
import {getCatalog} from "../localization/catalogs";
import {getProjects, type ProjectLocale} from "../projects-data";

export function projectCountLabel(value: string, locale: ProjectLocale) {
  return translatedText(value, getCatalog(locale,"projects")).replace(/11/g, String(getProjects(locale).length));
}
