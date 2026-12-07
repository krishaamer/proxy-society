import type {MetadataRoute} from "next";
import {translatedPaths,localesForPath,localePath,pageAlternates} from "./localization/locales";

export default function sitemap():MetadataRoute.Sitemap {
  const paths = [...translatedPaths, "/research/delegating-a-reschedule", "/research/a-conversation-i-didnt-know-i-was-having"];
  return paths.flatMap(path=>localesForPath(path).map(locale=>({
    url:"https://proxysociety.org"+localePath(locale,path),
    lastModified:new Date(path==="/research/a-conversation-i-didnt-know-i-was-having"?"2026-12-07":path==="/research/delegating-a-reschedule"?"2026-11-25":"2026-11-05"),
    changeFrequency:path.endsWith("/rights")?"yearly" as const:"monthly" as const,
    priority:path==="/"?1:path.endsWith("/rights")?0.5:0.8,
    alternates:{languages:pageAlternates(path,locale).languages},
  })));
}

