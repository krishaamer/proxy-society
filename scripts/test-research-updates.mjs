import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";

const updates = JSON.parse(readFileSync("app/research-updates.json","utf8"));
assert(updates.length >= 5);
assert.equal(new Set(updates.map(x=>x.id)).size, updates.length, "Unique editorial IDs");
for (const entry of updates) {
  assert.match(entry.id,/^[a-z0-9-]+$/);
  assert.match(entry.date,/^\d{4}-\d{2}-\d{2}$/);
  assert.equal(new Date(entry.date).toISOString().slice(0,10),entry.date);
  assert.match(entry.href,/^\/(research|projects|architecture|human-intent|social-permeability|proposal|vari)(\/|#|$)/);
  assert(entry.title && entry.project && entry.et?.title && entry.et?.project && entry["zh-TW"]?.title && entry["zh-TW"]?.project);
}
const base = "http://127.0.0.1:34617";
const child = spawn(process.execPath, ["node_modules/next/dist/bin/next","start","-p","34617","-H","127.0.0.1"], {stdio:"ignore",env:{...process.env,NEXT_TELEMETRY_DISABLED:"1"}});
let browser;
try {
  for (let attempt=0;attempt<60;attempt++) {
    try { if ((await fetch(base)).ok) break; } catch {}
    if(attempt===59) throw Error("Local server failed to start");
    await delay(250);
  }
  browser = await chromium.launch({headless:true,channel:process.env.PLAYWRIGHT_CHANNEL||undefined});
  const sorted = [...updates].sort((a,b)=>b.date.localeCompare(a.date));
  for (const prefix of ["","/et","/zh-tw","/fr","/ar"]) {
    for (const width of [390,1280]) {
      const context = await browser.newContext({ viewport:{width,height:900} });
      const page = await context.newPage();
      await page.goto(base+prefix+"/");
      const feed = page.locator("#research-updates");
      await feed.waitFor();
      assert.equal(await feed.locator("li").count(),5);
      const localeCode = prefix === "" ? "en" : prefix === "/zh-tw" ? "zh-TW" : prefix.slice(1);
      const expectedFallbacks = localeCode === "en" ? 0 : sorted.slice(0,5).filter(e => !e[localeCode]).length;
      const entries = feed.locator("li a");
      assert.equal(await feed.locator('li a[data-research-fallback="en"][lang="en"][hreflang="en"]').count(), expectedFallbacks);
      assert.equal(await entries.first().getAttribute("lang"), prefix === "/et" ? "et" : prefix === "/zh-tw" ? "zh-Hant-TW" : "en");
      assert.deepEqual(await feed.locator("time").evaluateAll(nodes=>nodes.map(n=>n.getAttribute("datetime"))),sorted.slice(0,5).map(e=>e.date));
      assert(await feed.evaluate(el=>el.scrollWidth<=el.clientWidth+1), "No overflow: "+prefix+" "+width);
      const result = await new AxeBuilder({page}).include("#research-updates").withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
      assert.deepEqual(result.violations.map(v=>[v.id,v.nodes.map(n=>n.target)]),[],"Feed accessibility: "+prefix+" "+width);
      await feed.locator("a").first().click();
      await page.waitForURL(base+prefix+"/research#research-updates");
      assert.equal(await page.locator("#research-updates li").count(),updates.length);
      const links=await page.locator("#research-updates li a").evaluateAll(nodes=>nodes.map(n=>n.getAttribute("href")));
      if (width===1280 && ["","/et","/zh-tw"].includes(prefix)) {
        for(const target of links) {
          const [route,anchor]=target.split("#");
          const response=await page.goto(base+route);
          assert.equal(response.status(),200,target);
          if(anchor) assert.equal(await page.locator("[id="+JSON.stringify(anchor)+"]").count(),1,target);
        }
      }
      console.log("Passed",prefix||"/",width);
      await context.close();
    }
  }
  console.log("Research feed browser and link checks passed.");
} finally {
  if(browser) await browser.close();
  child.kill();
}
