import type {MetadataRoute} from "next";
import updates from "./research-updates.json";
const latestUpdate = updates.reduce((latest, entry) => entry.date > latest ? entry.date : latest, "2026-11-05");
import {translatedPaths,localesForPath,localePath,pageAlternates} from "./localization/locales";

export default function sitemap():MetadataRoute.Sitemap {
  const consent = "/research/where-does-consent-go";
  const check = "/research/agent-check";
  const paths = [check, consent, ...translatedPaths, "/research/delegating-a-reschedule", "/research/a-conversation-i-didnt-know-i-was-having", "/research/ecological-stewardship", "/research/agent-code", "/research/algorithmic-work", "/projects/missing-work"];
  return paths.flatMap(path=>localesForPath(path).map(locale=>({
    url:(path===check||path===consent||path==="/research/agent-code"||path==="/research/ecological-stewardship"||path==="/research/algorithmic-work"?"https://www.proxysociety.org":"https://proxysociety.org")+localePath(locale,path),
    lastModified:new Date(path==="/"||path==="/research"||path==="/projects"||path==="/projects/missing-work"||path==="/projects/humanitys-backlog"||path==="/research/algorithmic-work"?latestUpdate:path===check?"2026-12-17":path===consent?"2026-12-16":path==="/research/agent-code"?"2026-12-23":path==="/research/ecological-stewardship"?"2026-12-07":path==="/research/a-conversation-i-didnt-know-i-was-having"?"2026-12-07":path==="/research/delegating-a-reschedule"?"2026-11-25":"2026-11-05"),
    changeFrequency:path.endsWith("/rights")?"yearly" as const:"monthly" as const,
    priority:path==="/"?1:path.endsWith("/rights")?0.5:0.8,
    alternates:{languages:path===check||path===consent||path==="/research/agent-code"||path==="/research/ecological-stewardship"||path==="/research/algorithmic-work"?{en:"https://www.proxysociety.org"+path,"x-default":"https://www.proxysociety.org"+path}:pageAlternates(path,locale).languages},
  })));
}
