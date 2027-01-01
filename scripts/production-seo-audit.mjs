/** Run after a production release: npm run test:seo:production
 * Default: verify every sitemap origin and representative deployed pages.
 * Pass --all to verify all sitemap pages with bounded concurrency.
 */
import assert from "node:assert/strict";
import {assertPageMetadata, assertRobots, canonicalOrigin, parseSitemap} from "./seo-audit-helpers.mjs";

async function direct(url) {
  const response = await fetch(url, {redirect: "manual", signal: AbortSignal.timeout(20000)});
  assert.equal(response.status, 200, "Expected direct HTTP 200: " + url + " (location: " + response.headers.get("location") + ")");
  return response.text();
}

const fieldNote = "/research/a-conversation-i-didnt-know-i-was-having";
const apex = await fetch("https://proxysociety.org" + fieldNote, {redirect: "manual", signal: AbortSignal.timeout(20000)});
assert([301, 308].includes(apex.status), "Apex must redirect permanently");
assert.equal(new URL(apex.headers.get("location"), "https://proxysociety.org").href, canonicalOrigin + fieldNote, "Apex redirect must preserve the path");

assertRobots(await direct(canonicalOrigin + "/robots.txt"));
const sitemap = parseSitemap(await direct(canonicalOrigin + "/sitemap.xml"));
const required = ["/", "/research", fieldNote, "/research/delegating-a-reschedule", "/et/research", "/zh-tw/research", "/ar/research"];
for (const path of required) assert(sitemap.some(url => url.pathname === path), "Missing sitemap entry: " + path);
const pages = process.argv.includes("--all") ? sitemap.map(url => url.href) : required.map(path => canonicalOrigin + path);
for (let i = 0; i < pages.length; i += 5) {
  await Promise.all(pages.slice(i, i + 5).map(async url => assertPageMetadata(await direct(url), url)));
}
console.log("Verified " + sitemap.length + " sitemap URL origins and " + pages.length + " direct production pages, plus robots and apex redirect.");
