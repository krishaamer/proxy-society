import type {MetadataRoute} from "next";
import updates from "./research-updates.json";
import {translatedPaths,localesForPath,localePath,pageAlternates} from "./localization/locales";

// Only the homepage and research index display the full feed or its latest entries.
const modified: Record<string, string> = {
  "/projects": "2026-12-23",
  "/projects/humanitys-backlog": "2026-12-23",
  "/research/agent-check": "2026-12-17",
  "/research/where-does-consent-go": "2026-12-16",
  "/research/ecological-stewardship": "2026-12-07",
  "/research/a-conversation-i-didnt-know-i-was-having": "2026-12-07",
  "/research/delegating-a-reschedule": "2026-11-25",
};
for (const { href, date } of updates) {
  for (const route of ["/", "/research", href.split("#")[0]]) {
    if (!modified[route] || date > modified[route]) modified[route] = date;
  }
}

export default function sitemap():MetadataRoute.Sitemap {
  const consent = "/research/where-does-consent-go";
  const check = "/research/agent-check";
  const paths = [check, consent, ...translatedPaths, "/research/delegating-a-reschedule", "/research/a-conversation-i-didnt-know-i-was-having", "/research/ecological-stewardship", "/research/agent-code", "/research/algorithmic-work", "/projects/missing-work"];
  return paths.flatMap(path=>localesForPath(path).map(locale=>({
    url:(path===check||path===consent||path==="/research/agent-code"||path==="/research/ecological-stewardship"||path==="/research/algorithmic-work"?"https://www.proxysociety.org":"https://proxysociety.org")+localePath(locale,path),
    lastModified: new Date(modified[path] ?? "2026-11-05"),
    changeFrequency:path.endsWith("/rights")?"yearly" as const:"monthly" as const,
    priority:path==="/"?1:path.endsWith("/rights")?0.5:0.8,
    alternates:{languages:path===check||path===consent||path==="/research/agent-code"||path==="/research/ecological-stewardship"||path==="/research/algorithmic-work"?{en:"https://www.proxysociety.org"+path,"x-default":"https://www.proxysociety.org"+path}:pageAlternates(path,locale).languages},
  })));
}
