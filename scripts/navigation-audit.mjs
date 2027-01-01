/**
 * Every public page must be findable through the sitemap and global navigation.
 * Exercise the actual desktop and keyboard/mobile menus in a production build.
 */
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import {registry} from "./language-registry.mjs";
import {assertPageMetadata, assertRobots, canonicalOrigin, parseSitemap} from "./seo-audit-helpers.mjs";

const port = 34571;
const base = "http://127.0.0.1:" + port;
const child = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(port), "-H", "127.0.0.1"], {
  env: { ...process.env, NODE_ENV: "production", NEXT_TELEMETRY_DISABLED: "1" },
  stdio: ["ignore", "pipe", "pipe"]
});
let output = "";
child.stdout.on("data", data => { output += data; });
child.stderr.on("data", data => { output += data; });
let browser;

async function waitForServer() {
  for (let attempt = 0; attempt < 60; attempt++) {
    if (child.exitCode !== null) throw new Error("Next server exited: " + output);
    try {
      const response = await fetch(base + "/", { signal: AbortSignal.timeout(2000) });
      if (response.ok) return;
    } catch {}
    await delay(250);
  }
  throw new Error("Next server did not start: " + output);
}

async function main() {
  await waitForServer();
  const sitemapResponse = await fetch(base + "/sitemap.xml", {redirect: "manual"});
  assert.equal(sitemapResponse.status, 200, "Sitemap HTTP status");
  const paths = parseSitemap(await sitemapResponse.text()).map(url => url.pathname);
  const robotsResponse = await fetch(base + "/robots.txt", {redirect: "manual"});
  assert.equal(robotsResponse.status, 200, "Robots HTTP status");
  assertRobots(await robotsResponse.text());
  const required = [
    "/", "/zh-tw", "/research", "/zh-tw/research",
    "/research/a-conversation-i-didnt-know-i-was-having",
    "/research/agent-code",
    "/architecture", "/human-intent", "/proposal", "/social-permeability",
    "/projects", "/zh-tw/projects", "/vari", "/zh-tw/vari",
    "/contact", "/zh-tw/contact", "/et/projects/chickens-no-cages"
  ];
  for (const path of required) assert(paths.includes(path), "Missing from sitemap: " + path);

  // Every concrete App Router page must be indexed. Dynamic [slug] routes
  // are verified through their expanded project sitemap entries below.
  function collectPages(dir) {
    return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
      const fullPath = join(dir, entry.name);
      return entry.isDirectory() ? collectPages(fullPath) : entry.name === "page.tsx" ? [fullPath] : [];
    });
  }
  const concretePages = collectPages("app")
    .map(file => "/" + relative("app", file).split(sep).filter(part => !/^\(.+\)$/.test(part)).join("/").replace(/(^|\/)page\.tsx$/, ""))
    .map(path => path.replace(/\/$/, "") || "/")
    .filter(path => !path.includes("["));
  for (const path of concretePages) assert(paths.includes(path), "Page exists but is omitted from sitemap: " + path);

  const graph = new Map();
  for (const path of paths) {
    const response = await fetch(base + path, { redirect: "manual", signal: AbortSignal.timeout(10000) });
    assert.equal(response.status, 200, "Invalid sitemap page: " + path);
    const html = await response.text();
    assertPageMetadata(html, canonicalOrigin + path);
    assert.match(html, /<main\b[^>]*id="main-content"/, "Missing skip-link target: " + path);
    assert.match(html, /<h1\b/, "Missing primary heading: " + path);
    assert.match(html, /class="desktop-nav"/, "Missing site-wide navigation: " + path);
    assert.match(html, /class="mobile-menu"/, "Missing mobile menu: " + path);
    const locale=registry.activeLocales.find(code=>code!=="en"&&(path==="/"+code.toLowerCase()||path.startsWith("/"+code.toLowerCase()+"/")))??"en";
    assert(html.includes('href="'+registry.localePath(locale,"/research")+'"'), "Missing research hub navigation: " + path);

    const links = [...html.matchAll(/<a\b[^>]*href="([^"]+)"/g)]
      .map(match => match[1].replaceAll("&amp;", "&"))
      .filter(href => !href.startsWith("mailto:") && !href.startsWith("tel:"))
      .map(href => new URL(href, base + path))
      .filter(url => url.origin === base)
      .map(url => url.pathname);
    graph.set(path, links);
  }

  const reachable = new Set(["/"]);
  const queue = ["/"];
  while (queue.length > 0) {
    for (const next of graph.get(queue.shift()) ?? []) {
      if (!reachable.has(next) && graph.has(next)) {
        reachable.add(next);
        queue.push(next);
      }
    }
  }
  const stranded = paths.filter(path => !reachable.has(path));
  assert.deepEqual(stranded, [], "Sitemap pages not discoverable from home through internal links");
  console.log("Checked all " + paths.length + " sitemap pages, including canonical metadata, static route coverage and inbound link reachability.");

  browser = await chromium.launch({ headless: true, channel: process.env.PLAYWRIGHT_CHANNEL || undefined });
  const desktopContext = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const desktop = await desktopContext.newPage();
  await desktop.goto(base + "/");
  assert(await desktop.locator(".desktop-nav").isVisible(), "Desktop navigation hidden");
  await desktop.locator('.desktop-nav a[href="/research"]').click();
  await desktop.waitForURL(base + '/research');
  assert(new URL(desktop.url()).pathname === "/research", "Research not reachable from desktop menu");

  const researchLinks = await desktop.locator(".research-track-grid a").evaluateAll(elements => elements.map(el => el.getAttribute("href")));
  for (const route of ["/architecture", "/human-intent", "/proposal", "/social-permeability"]) {
    assert(researchLinks.includes(route), "Unlisted research article: " + route);
  }
  await desktop.locator('a[href="/research/agent-code"]').click();
  await desktop.waitForURL(base + "/research/agent-code");
  assert.match(await desktop.locator("h1").innerText(), /agent act for\?/);
  assert(await desktop.getByRole("link", { name: "Read the Riigikogu bill record and current status" }).isVisible());
  await desktop.goto(base + "/proposal");
  assert(await desktop.locator('.related-research a[href="/social-permeability"]').count() > 0, "Missing cross-links on proposal");

  const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const mobile = await mobileContext.newPage();
  for (const [start, target] of [["/", "/research"], ["/zh-tw", "/zh-tw/research"], ["/social-permeability", "/research"]]) {
    await mobile.goto(base + start);
    const menu = mobile.locator(".mobile-menu");
    assert(await menu.locator(":scope > summary").isVisible(), "Mobile menu trigger hidden: " + start);
    assert(!(await mobile.locator(".desktop-nav").isVisible()), "Desktop links visible at mobile size: " + start);
    await menu.locator(":scope > summary").focus();
    await mobile.keyboard.press("Enter");
    assert(await menu.evaluate(element => element.open), "Enter did not open mobile menu: " + start);
    const item = menu.locator('nav a[href="' + target + '"]');
    assert(await item.isVisible(), "Mobile research link hidden: " + start);
    await item.click();
    await mobile.waitForURL(base + target);
    assert.equal(new URL(mobile.url()).pathname, target, "Mobile navigation did not reach " + target);
  }
  await mobile.goto(base + "/research");
  await mobile.locator('a[href="/research/agent-code"]').click();
  await mobile.waitForURL(base + "/research/agent-code");
  assert(await mobile.locator("h1").isVisible(), "Agent-code heading hidden on mobile");
  assert(await mobile.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Agent-code mobile overflow");
  for (const path of ["/", "/research", "/research/agent-code", "/research/delegating-a-reschedule", "/research/a-conversation-i-didnt-know-i-was-having", "/architecture", "/human-intent", "/proposal", "/social-permeability", "/projects", "/vari", "/contact", "/zh-tw", "/zh-tw/research", "/zh-tw/projects", "/zh-tw/vari", "/zh-tw/contact"]) {
    await mobile.goto(base + path);
    const results = await new AxeBuilder({ page: mobile })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    assert.equal(results.violations.length, 0,
      "WCAG issues on " + path + ": " + JSON.stringify(results.violations.map(v => ({ rule: v.id, selectors: v.nodes.slice(0, 4).map(n => n.target) }))));
  }
  console.log("Research links, keyboard-operated mobile navigation and major-route automated accessibility scans passed.");
}

try { await main(); }
finally {
  if (browser) await browser.close();
  child.kill("SIGTERM");
  await delay(200);
  if (child.exitCode === null) child.kill("SIGKILL");
}
