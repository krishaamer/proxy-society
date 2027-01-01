/** Production checks for translation coverage, language identity, equivalent-page
 * navigation, diagrams and the interactive lab. No external services are used. */
import assert from "node:assert/strict";
import fs from "node:fs";
import {spawn} from "node:child_process";
import {setTimeout as delay} from "node:timers/promises";
import {chromium} from "playwright";
import AxeBuilder from "@axe-core/playwright";

import {registry} from "./language-registry.mjs";
const {translatedPaths,localePath,localesForPath,languagePlan,htmlLanguages,activeLocales}=registry;
assert.equal(languagePlan.filter(([, ,eu])=>eu).length,24,"All official EU languages planned");
assert.equal(languagePlan.length,38,"All requested languages and regional editions are planned");
for(const code of ['ru','nb','tr','zh-CN','id','vi','ar','hi','pt-BR','es-419'])assert(languagePlan.some(([planned])=>planned===code),'Requested edition '+code);
const inventory=JSON.parse(fs.readFileSync("writing/localization/source-strings.json"));
const untranslated=new Set();
for(const [scope,strings] of Object.entries(inventory)){
  const catalog=JSON.parse(fs.readFileSync(`app/localization/et/${scope}.json`));
  assert.deepEqual(strings.filter(key=>!(key in catalog)),[],`Missing ${scope} translations; refresh the catalog when source copy changes`);
  for(const [key,value] of Object.entries(catalog))if(key!==value)untranslated.add(key);
}
// Language autonyms are deliberately written in their own language.
untranslated.delete("English");
const port=34573,base=`http://127.0.0.1:${port}`;
const child=spawn(process.execPath,["node_modules/next/dist/bin/next","start","-p",String(port),"-H","127.0.0.1"],{env:{...process.env,NODE_ENV:"production",NEXT_TELEMETRY_DISABLED:"1"},stdio:["ignore","pipe","pipe"]});
let output="",browser;child.stdout.on("data",d=>{output+=d;});child.stderr.on("data",d=>{output+=d;});
async function ready(){for(let i=0;i<60;i++){if(child.exitCode!==null)throw Error(output);try{if((await fetch(base+"/et")).ok)return;}catch{}await delay(250);}throw Error("Preview timeout: "+output);}
try{
 await ready();browser=await chromium.launch({headless:true,channel:process.env.PLAYWRIGHT_CHANNEL||undefined});
 const context=await browser.newContext({viewport:{width:1440,height:1000}});
 const page=await context.newPage(),errors=[];page.on("pageerror",e=>errors.push(e.message));
 const review=[];
 for(const path of translatedPaths){
  const route=localePath("et",path),response=await page.goto(base+route,{waitUntil:"load"});
  assert.equal(response.status(),200,route);
  const content=await page.evaluate(()=>{
   const main=document.querySelector("main"),walker=document.createTreeWalker(main,NodeFilter.SHOW_TEXT);let n;const texts=[];
   while((n=walker.nextNode()))if(!["SCRIPT","STYLE"].includes(n.parentElement.tagName))texts.push(n.textContent.replace(/\s+/g," ").trim());
   const labels=[...main.querySelectorAll("[aria-label],[alt],[title],[placeholder]")].flatMap(el=>["aria-label","alt","title","placeholder"].map(a=>el.getAttribute(a)).filter(Boolean));
   return {lang:document.documentElement.lang,mainLang:main.lang,title:document.title,description:document.querySelector('meta[name="description"]')?.content,canonical:document.querySelector('link[rel="canonical"]')?.href,alternates:[...document.querySelectorAll('link[rel="alternate"][hreflang]')].map(a=>[a.hreflang,a.href]),texts,labels,body:main.innerText,heading:document.querySelector("h1").innerText,
    links:[...main.querySelectorAll('a[href^="/"]:not(.locale-switch)')].map(a=>a.getAttribute("href")),
    diagramIssues:[...main.querySelectorAll('svg text')].flatMap(t=>{const b=t.getBBox(),v=t.closest('svg').viewBox.baseVal,budget=Number(t.getAttribute('data-fit-width')||Infinity);return b.x< -1||b.x+b.width>v.width+1||b.width>budget+1?[{text:t.textContent,width:b.width,budget}]:[];})};
  });
  assert.equal(content.lang,"et",route+" HTML language");assert.equal(content.mainLang,"et",route+" content language");
  assert.equal(await page.locator("h1").count(),1,route+" heading");assert(content.description,route+" description");assert.equal(content.canonical,"https://www.proxysociety.org"+route,route+" canonical");
  const expected=localesForPath(path).map(code=>[htmlLanguages[code],"https://www.proxysociety.org"+localePath(code,path)]);expected.push(["x-default","https://www.proxysociety.org"+path]);
  assert.deepEqual(content.alternates,expected,route+" alternate languages");
  assert.deepEqual([...new Set([...content.texts,...content.labels].filter(t=>untranslated.has(t)))],[],route+" untranslated visible text or accessible labels");
  assert.deepEqual(content.diagramIssues,[],route+" diagram text fits");
  assert.deepEqual(content.links.filter(href=>translatedPaths.includes(href.split(/[?#]/)[0])),[],route+" internal links stay in Estonian");
  const switches=await page.locator('.desktop-nav .locale-switch').evaluateAll(elements=>elements.map(e=>e.getAttribute('href')));
  assert(switches.includes(path),route+" English switch preserves page");
  if(localesForPath(path).includes('zh-TW'))assert(switches.includes(localePath('zh-TW',path)),route+" Chinese switch preserves page");
  for(const code of localesForPath(path).filter(code=>code!=="et")){
   const other=await fetch(base+localePath(code,path)).then(r=>r.text());
   assert(other.includes(`<html lang="${htmlLanguages[code]}"`),route+" equivalent page HTML language "+code);
   assert(other.includes(`hrefLang="et" href="https://www.proxysociety.org${route}"`) || other.includes(`hreflang="et" href="https://www.proxysociety.org${route}"`),route+" reciprocal language alternative from "+code);
  }
  review.push({route,...content});
 }
 console.log("All 21 Estonian pages passed text, metadata, links and diagram checks.");
 for(const width of [320,390,768,1024,1440]){
  await page.setViewportSize({width,height:900});
  for(const path of translatedPaths){const route=localePath('et',path);await page.goto(base+route);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),route+" fits viewport "+width);}
 }
 await page.setViewportSize({width:390,height:844});
 for(const path of ['/', '/architecture', '/projects/haam-pay']){
  await page.goto(base+localePath('et',path));const menu=page.locator('.mobile-menu');await menu.locator(':scope > summary').focus();await page.keyboard.press('Enter');assert(await menu.evaluate(el=>el.open),'Keyboard opens mobile menu');await menu.locator('a[href="/et/research"]').click();await page.waitForURL(base+'/et/research');assert.equal(new URL(page.url()).pathname,'/et/research');
 }
 await page.goto(base+'/et');const lab=page.locator('.lab-shell');assert.equal(await lab.locator('.scenario-button').count(),6);
 // Compare the Estonian interaction with the canonical English interaction,
 // including all scores and behavior states, rather than duplicating its data.
 const english=await context.newPage();await english.goto(base+'/');
 for(let i=0;i<6;i++){
  await lab.locator('.scenario-button').nth(i).click();await english.locator('.scenario-button').nth(i).click();
  assert.deepEqual(await lab.locator('.meter-label span:last-child').allTextContents(),await english.locator('.meter-label span:last-child').allTextContents(),'Scenario '+i+' preserves scores');
  assert.equal(await lab.locator('.verdict-pill').getAttribute('class'),await english.locator('.verdict-pill').getAttribute('class'),'Scenario '+i+' preserves verdict');
  assert.notEqual(await lab.locator('.verdict-summary').innerText(),await english.locator('.verdict-summary').innerText(),'Scenario '+i+' translated');
  const scan=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
  assert.deepEqual(scan.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)})),[],'Estonian lab accessibility scenario '+i);
 }
 for(const route of ['/et/research','/et/architecture','/et/human-intent','/et/proposal','/et/social-permeability','/et/projects','/et/vari','/et/contact']){
  await page.goto(base+route);const scan=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();assert.deepEqual(scan.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)})),[],route+' automated accessibility');
 }
 for(const code of languagePlan.map(([c])=>c).filter(c=>!activeLocales.includes(c)))assert.equal((await fetch(base+'/'+code.toLowerCase())).status,404,'Planned language has no misleading fallback '+code);
 const manifest=await fetch(base+'/et/manifest.webmanifest').then(r=>r.json());assert.equal(manifest.lang,'et');assert.equal(manifest.start_url,'/et');
 assert.deepEqual(errors,[],'No browser errors or hydration failures');
 if(process.env.LOCALIZATION_REVIEW_DIR){fs.mkdirSync(process.env.LOCALIZATION_REVIEW_DIR,{recursive:true});fs.writeFileSync(process.env.LOCALIZATION_REVIEW_DIR+'/estonian-copy.md','# Proxy Society eestikeelne veebitekst\n\nStaatus: kohalik ülevaatusmustand, avaldamata. Lähtekood: `app/localization/et/` ja olemasolevad eestikeelsed kanaprojekti moodulid. Genereeritud brauseris renderdatud tekstist.\n\n'+review.map(p=>'## '+p.route+'\n\nPealkiri: '+p.title+'\n\nKirjeldus: '+p.description+'\n\n'+p.body+'\n').join('\n'));}
 console.log(`PASS: ${translatedPaths.length} Estonian pages, 5 viewport widths, equivalent-page switches, metadata, catalogs, diagrams, all 6 interactive scenarios and automated accessibility checks. Availability follows the ${activeLocales.length}-language registry.`);
}finally{if(browser)await browser.close();child.kill('SIGTERM');await delay(200);if(child.exitCode===null)child.kill('SIGKILL');}
