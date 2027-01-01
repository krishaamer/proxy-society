/** Shared assertions for local-build and deployed SEO audits.
 * Keep the expected public origin independent of app metadata configuration.
 */
import assert from "node:assert/strict";

export const canonicalOrigin = "https://www.proxysociety.org";
const decode = value => value.replaceAll("&amp;", "&");
const attribute = (tag, name) => tag.match(new RegExp('\\b' + name + '="([^"]*)"', 'i'))?.[1];

export function assertCanonicalOrigin(value, context) {
  assert(value, "Missing URL: " + context);
  const url = new URL(decode(value));
  assert.equal(url.origin, canonicalOrigin, "Non-canonical origin: " + context + " (" + value + ")");
  return url;
}

export function parseSitemap(xml) {
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => assertCanonicalOrigin(match[1], "sitemap loc"));
  assert(urls.length > 0, "Sitemap contains no URLs");
  assert.equal(new Set(urls.map(url => url.href)).size, urls.length, "Duplicate sitemap URLs");
  for (const match of xml.matchAll(/<xhtml:link\b[^>]*>/g)) {
    assertCanonicalOrigin(attribute(match[0], "href"), "sitemap hreflang");
  }
  return urls;
}

export function assertRobots(robots) {
  assert(robots.split(/\r?\n/).some(line => line.trim() === "Sitemap: " + canonicalOrigin + "/sitemap.xml"),
    "robots.txt must advertise the canonical sitemap");
}

export function assertPageMetadata(html, url) {
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1];
  assert(head, "Missing HTML head: " + url);
  const links = [...head.matchAll(/<link\b[^>]*>/gi)].map(match => match[0]);
  const canonicals = links.filter(tag => attribute(tag, "rel") === "canonical");
  assert.equal(canonicals.length, 1, "Expected exactly one canonical: " + url);
  assert.equal(assertCanonicalOrigin(attribute(canonicals[0], "href"), url + " canonical").href, url, "Canonical URL mismatch");
  for (const tag of links.filter(tag => attribute(tag, "rel") === "alternate" && attribute(tag, "hreflang"))) {
    assertCanonicalOrigin(attribute(tag, "href"), url + " hreflang");
  }
  for (const match of head.matchAll(/<meta\b[^>]*>/gi)) {
    if (attribute(match[0], "property") === "og:url") assertCanonicalOrigin(attribute(match[0], "content"), url + " og:url");
  }
}
