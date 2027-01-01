import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {setTimeout as delay} from "node:timers/promises";
import {chromium} from "playwright";
import AxeBuilder from "@axe-core/playwright";

const base="http://127.0.0.1:34619";
const server=spawn(process.execPath,["node_modules/next/dist/bin/next","start","-p","34619","-H","127.0.0.1"],{stdio:"ignore"});
const sectionIds=["work","autonomy","estonia","bolt","korea","jeju","manila","design","projects"];
const localizedEditions=[
 ["","en","ltr"],
 ["/et","et","ltr"],
 ["/zh-tw","zh-Hant-TW","ltr"],
 ["/ko","ko","ltr"],
 ["/nl","nl","ltr"],
 ["/ja","ja","ltr"],
 ["/zh-cn","zh-Hans-CN","ltr"],
 ["/fr","fr","ltr"],
 ["/de","de","ltr"],
 ["/es","es","ltr"],
 ["/pt","pt","ltr"],
 ["/ar","ar","rtl"],
];
let browser;
try{
 for(let i=0;i<80;i++){try{if((await fetch(base)).ok)break;}catch{}if(i===79)throw Error("Server failed to start");await delay(250);}
 browser=await chromium.launch({headless:true,channel:process.env.PLAYWRIGHT_CHANNEL||undefined});
 for(const prefix of ["","/et","/zh-tw","/ko","/fr","/ar"]){
  const hasMissingWork=["","/et","/zh-tw"].includes(prefix);
  const wanted=hasMissingWork?prefix+"/projects/missing-work":"/projects/missing-work";
  const articleTarget=hasMissingWork?prefix+"/research/algorithmic-work":"/research/algorithmic-work";
  const backlogTarget=hasMissingWork?prefix+"/projects/humanitys-backlog":"/projects/humanitys-backlog";
  for(const width of [390,1280]){
   const context=await browser.newContext({viewport:{width,height:900}});
   const page=await context.newPage();
   await page.goto(base+prefix+"/projects");
   const cards=page.locator('a[class*="projectCard"]');
   assert.equal(await cards.count(),12,prefix+" project count");
   const missing=cards.filter({hasText:"MISSING"});
   assert.equal(await missing.count(),1,prefix);
   assert.equal(await missing.getAttribute("href"),wanted,prefix);
   if(wanted==="/projects/missing-work"&&prefix!==""){assert.equal(await missing.getAttribute("lang"),"en");assert.equal(await missing.getAttribute("hreflang"),"en");assert.equal(await missing.getAttribute("data-research-fallback"),"en");}
   await missing.click();await page.waitForURL(base+wanted);
   assert.equal(new URL(page.url()).pathname,wanted);
   assert.equal(await page.locator('#research-heading').count(),1);
   assert.equal(await page.locator('h1').count(),1);
   assert(await page.locator('main').evaluate(el=>el.scrollWidth<=el.clientWidth+1),prefix+" case overflow");
   const link=page.locator(`a[href="${articleTarget}"]`).first();
   await link.click();await page.waitForURL(base+articleTarget);
   assert.equal(new URL(page.url()).pathname,articleTarget);
   assert.equal(await page.locator("article h2").count(),9);
   assert.equal(await page.locator("#jeju-field-note").count(),1);
   assert.equal(await page.locator('article a[href="https://doi.org/10.6092/issn.1561-8048/20869"]').count(),1);
   assert(!(await page.locator("article").innerText()).includes("The photograph establishes event context"));
   assert(!(await page.locator("article").innerText()).includes("not a measured outcome"));
   assert.equal(await page.locator("#bolt-flow-caption").count(),1);
   for(const id of ["jeju-forum-photo","manila-book-stop-photo"]){
    const figure=page.locator("#"+id);assert.equal(await figure.count(),1);
    const img=figure.locator("img");assert.equal(await img.count(),1);assert((await img.getAttribute("alt")).length>20);
    await img.scrollIntoViewIfNeeded();
    await img.evaluate(el=>el.decode());
    assert(await img.evaluate(el=>el.naturalWidth>0&&el.getBoundingClientRect().width<=el.parentElement.clientWidth+1),id+" image load/overflow");
   }
   assert.equal(await page.locator('article a[href="https://bolt.eu/en-ee/support/articles/115002925114/"]').count(),1);
   assert.equal(await page.locator('article a[href="https://fairwork.oii.ox.ac.uk/en/ratings/platforms/philippines-grabfood-express/?y=2025"]').count(),1);
   assert.equal(await page.locator('article a[href="/research/agent-code#jeju-delegation"]').count(),1);
   for(const id of sectionIds)assert.equal(await page.locator("#"+id).count(),1);
   assert(await page.locator('main').evaluate(el=>el.scrollWidth<=el.clientWidth+1),"article overflow");
   const axe=await new AxeBuilder({page}).include("article").withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();assert.deepEqual(axe.violations.map(v=>[v.id,v.nodes.map(n=>n.target)]),[]);
   await page.locator(`article a[href="${backlogTarget}"]`).click();await page.waitForURL(base+backlogTarget);
   assert.equal(await page.locator(`a[href="${articleTarget}"]`).count(),1);
   await context.close();
   console.log("Passed",prefix||"/",width);
  }
 }
 for(const [prefix,expectedLang,expectedDir] of localizedEditions){
  const route=prefix+"/research/algorithmic-work";
  const backlogTarget=prefix+"/projects/humanitys-backlog";
  for(const width of [390,1280]){
   const context=await browser.newContext({viewport:{width,height:900}});
   const page=await context.newPage();
   const response=await page.goto(base+route);
   assert.equal(response.status(),200,route);
   assert.equal(await page.locator("html").getAttribute("lang"),expectedLang,route+" html lang");
   assert.equal(await page.locator("main").getAttribute("lang"),expectedLang,route+" main lang");
   assert.equal(await page.locator("main").getAttribute("dir"),expectedDir,route+" main dir");
   assert.equal(await page.locator("article h2").count(),9,route+" h2 count");
   for(const id of sectionIds)assert.equal(await page.locator("#"+id).count(),1,route+" #"+id);
   assert.equal(await page.locator(`article a[href="${backlogTarget}"]`).count(),1,route+" backlog link");
   assert.equal(await page.locator(".desktop-nav .locale-switch").count(),11,route+" language switcher count");
   assert(await page.locator("main").evaluate(el=>el.scrollWidth<=el.clientWidth+1),route+" overflow "+width);
   if(width===1280){
    const axe=await new AxeBuilder({page}).include("article").withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
    assert.deepEqual(axe.violations.map(v=>[v.id,v.nodes.map(n=>n.target)]),[],route+" axe");
   }
   await context.close();
  }
  console.log("Passed localized edition",route);
 }
 console.log("Labour article, 12 localized editions, and MISSING cross-project links passed.");
}finally{await browser?.close();server.kill();}
