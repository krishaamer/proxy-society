import type {MetadataRoute} from "next";
import {translatedPaths,localesForPath,localePath,pageAlternates} from "./localization/locales";

export default function sitemap():MetadataRoute.Sitemap {
  return translatedPaths.flatMap(path=>localesForPath(path).map(locale=>({
    url:"https://proxysociety.org"+localePath(locale,path),
    lastModified:new Date("2026-11-04"),
    changeFrequency:path.endsWith("/rights")?"yearly" as const:"monthly" as const,
    priority:path==="/"?1:path.endsWith("/rights")?0.5:0.8,
    alternates:{languages:pageAlternates(path,locale).languages},
  })));
}
