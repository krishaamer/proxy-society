/** Built-page checks and review exports for every complete translation. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname,join} from 'node:path';
import {spawn} from 'node:child_process';
import {setTimeout as delay} from 'node:timers/promises';
import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {registry} from './language-registry.mjs';
import {publicIdentities} from './language-identities.mjs';
function cleanReadingCopy(text){return text.split('\n').map(line=>line.trimEnd()).filter(line=>!/^\s*(?:#{1,6}|>|-)\s*$/.test(line)).join('\n').replace(/\n{3,}/g,'\n\n').trim()+'\n';}
const {activeLocales,translatedPaths,localesForPath,localePath,htmlLanguages,openGraphLanguages,languageNames,textDirection}=registry;
const chosen=process.env.LOCALES?.split(',')??activeLocales.filter(c=>c!=='en'&&c!=='zh-TW');
const port=Number(process.env.LOCALIZATION_PORT??34575);
const base='http://127.0.0.1:'+port;
const child=spawn(process.execPath,['node_modules/next/dist/bin/next','start','-p',String(port),'-H','127.0.0.1'],{env:{...process.env,NODE_ENV:'production',NEXT_TELEMETRY_DISABLED:'1'},stdio:['ignore','pipe','pipe']});
let log='',browser;child.stdout.on('data',d=>{log+=d;});child.stderr.on('data',d=>{log+=d;});
const issues=[],report=[],identity=new Set([...Object.values(languageNames),...publicIdentities]);
function check(ok,locale,route,kind,detail){if(!ok)issues.push({locale,route,kind,detail});}
for(const file of fs.readdirSync('app/localization/et').filter(f=>f.endsWith('.json'))){for(const [k,v] of Object.entries(JSON.parse(fs.readFileSync('app/localization/et/'+file))))if(k===v)identity.add(k);}
for(const word of ['ALLOW','ASK','DENY','GDPR','API','MCP','P/S','Proxy Society','PROXY SOCIETY','Proxy Society MTÜ','Kris Haamer','GitHub','CC BY-SA 3.0','CC BY-SA 4.0','CC BY 4.0'])identity.add(word);
async function clipping(page){return page.evaluate(()=>{
 const main=document.querySelector('main'),walker=document.createTreeWalker(main,NodeFilter.SHOW_TEXT),issues=[];let node;
 while((node=walker.nextNode())){
  const parent=node.parentElement,text=node.textContent.trim();
  if(!text||parent.closest('script,style,svg,.section-nav,.language-options,.signal-ticker')||!parent.closest('h1,h2,h3,p,strong,button,a'))continue;
  const range=document.createRange();range.selectNodeContents(node);
  for(const box of range.getClientRects())if(box.width&&box.height&&(box.left< -3||box.right>innerWidth+3)){issues.push({text:text.slice(0,100),left:Math.round(box.left),right:Math.round(box.right),viewport:innerWidth});break;}
 }
 return issues.slice(0,12);
});}
async function content(page){
 await page.evaluate(()=>document.fonts.ready);
 return page.evaluate(()=>{
 const main=document.querySelector('main'),walker=document.createTreeWalker(main,NodeFilter.SHOW_TEXT),texts=[];let node;
 while((node=walker.nextNode()))if(!node.parentElement.closest('script,style,footer,blockquote[lang="et"],cite,[data-research-fallback="en"][lang="en"]')){const t=node.textContent.replace(/\s+/g,' ').trim();if(t)texts.push(t);}
 const svg=[...main.querySelectorAll('svg text')].flatMap(t=>{const b=t.getBBox(),v=t.closest('svg').viewBox.baseVal,budget=Number(t.getAttribute('data-fit-width')||Infinity);return b.x< -1||b.x+b.width>v.width+1||b.width>budget+1?[{text:t.textContent,x:b.x,width:b.width,viewWidth:v.width,budget}]:[];});
 function md(e){if(e.nodeType===Node.TEXT_NODE)return e.textContent;if(e.nodeType!==Node.ELEMENT_NODE)return '';const tag=e.tagName,text=e.innerText?.replace(/\n+/g,' ').trim()??'';if(['HEADER','NAV','FOOTER','SCRIPT','STYLE'].includes(tag)||e.getAttribute('aria-hidden')==='true')return '';if(/^H[1-6]$/.test(tag))return '\n\n'+'#'.repeat(Math.min(6,Number(tag[1])+2))+' '+text+'\n\n';if(tag==='P')return '\n\n'+text+'\n\n';if(tag==='BLOCKQUOTE')return '\n\n> '+text+'\n\n';if(tag==='SVG')return '\n\n> '+[...e.querySelectorAll('title,desc')].map(n=>n.textContent.trim()).join(' ')+'\n\n';if(tag==='UL'||tag==='OL')return '\n\n'+[...e.children].map(n=>'- '+n.innerText.replace(/\n+/g,' ')).join('\n')+'\n\n';if(tag==='A')return e.getAttribute('href')?.startsWith('http')?'['+text+']('+e.href+')':text;return '\n'+[...e.childNodes].map(md).join('')+'\n';}
 return {lang:document.documentElement.lang,mainLang:main.lang,title:document.title,description:document.querySelector('meta[name="description"]')?.content,ogLocale:document.querySelector('meta[property="og:locale"]')?.content,canonical:document.querySelector('link[rel="canonical"]')?.href,alternates:[...document.querySelectorAll('link[rel="alternate"][hreflang]')].map(e=>[e.hreflang,e.href]),texts,svg,markdown:md(main).replace(/\n{3,}/g,'\n\n').trim(),overflow:document.documentElement.scrollWidth>innerWidth+1};
});}
async function directory(page){
 await page.goto(base+'/projects/chickens-no-cages');
 return directoryAtCurrentPage(page);
}
async function directoryAtCurrentPage(page){
 const names=[],texts=[],entries=[];
 for(let i=0;i<12;i++){
  await page.locator('#outreach details').evaluateAll(nodes=>nodes.forEach(node=>{node.open=true;}));
  names.push(...await page.locator('#outreach details summary strong').allTextContents());
  entries.push(...await page.locator('#outreach details').allInnerTexts());
  texts.push(...(await content(page)).texts);
  const next=page.locator('#outreach nav button').last();if(!await next.count()||await next.isDisabled())break;
  const previous=await page.locator('#outreach details summary strong').first().innerText();await next.click();
  await page.waitForFunction(previous=>document.querySelector('#outreach details summary strong')?.textContent!==previous,previous);
 }
 return {names,texts,entries};
}
try{
 for(let i=0;i<60;i++){try{if((await fetch(base+'/')).ok)break;}catch{}if(child.exitCode!==null||i===59)throw Error(log);await delay(250);}
 browser=await chromium.launch({headless:true,channel:process.env.PLAYWRIGHT_CHANNEL||undefined});const context=await browser.newContext({viewport:{width:1440,height:1000}}),page=await context.newPage(),english=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
 const references={};for(const path of translatedPaths){await english.goto(base+path);references[path]=await content(english);}
 const originalDirectory=await directory(english);assert(new Set(originalDirectory.names).size===101,'English directory completeness');
 for(const locale of chosen){
  assert(activeLocales.includes(locale),'Incomplete locale: '+locale);const review=[];
  const localIdentity=new Set(identity);
  if(locale!=='et'){const catalogs=JSON.parse(fs.readFileSync('app/localization/catalogs/'+locale+'.json'));for(const scope of Object.values(catalogs))for(const [key,value] of Object.entries(scope)){if(key===value)localIdentity.add(key);if(/^[\p{L}]{3,}$/u.test(value))localIdentity.add(value);}}
  for(const path of translatedPaths){
   const route=localePath(locale,path),response=await page.goto(base+route,{waitUntil:'load'}),data=await content(page);
   check(response.status()===200,locale,route,'http',response.status());check(data.lang===htmlLanguages[locale]&&data.mainLang===htmlLanguages[locale],locale,route,'language',[data.lang,data.mainLang]);check(await page.locator('h1').count()===1,locale,route,'h1',null);check(data.canonical==='https://www.proxysociety.org'+route,locale,route,'canonical',data.canonical);check(data.ogLocale===openGraphLanguages[locale],locale,route,'social metadata language',data.ogLocale);check((data.title.match(/Proxy Society/g)??[]).length===1,locale,route,'single site name in title',data.title);
   const expected=localesForPath(path).map(c=>[htmlLanguages[c],'https://www.proxysociety.org'+localePath(c,path)]);expected.push(['x-default','https://www.proxysociety.org'+path]);check(JSON.stringify(data.alternates)===JSON.stringify(expected),locale,route,'alternates',data.alternates);check(!data.overflow,locale,route,'overflow',1440);const desktopClipping=await clipping(page);check(!desktopClipping.length,locale,route,'text-clipping',desktopClipping);check(!data.svg.length,locale,route,'svg',data.svg);
   check(await page.locator('html').getAttribute('dir')===textDirection(locale),locale,route,'document direction',textDirection(locale));
   if(locale==='ar'||locale==='hi'){
    const required=locale==='ar'?['Noto Sans Arabic','العربية']:['Noto Sans Devanagari','हिन्दी'];
    check(await page.evaluate(([font,sample])=>document.fonts.check('16px "'+font+'"',sample),required),locale,route,'script font loaded',required[0]);
   }
   if(locale==='ar'){
    check(await page.evaluate(()=>getComputedStyle(document.body).direction)==='rtl',locale,route,'Arabic page direction',null);
    check(await page.evaluate(()=>getComputedStyle(document.querySelector('main')).direction)==='rtl',locale,route,'Arabic content direction',null);
    const font=await page.evaluate(()=>getComputedStyle(document.body).fontFamily);
    check(font.includes('Noto Sans Arabic'),locale,route,'Arabic script font',font);
    if(path==='/projects/chickens-no-cages'){
     const buttons=await page.locator('#outreach nav button').allInnerTexts();
     check(buttons[0]?.includes('→')&&buttons[1]?.includes('←'),locale,route,'Arabic pagination direction',buttons);
     check(await page.locator('#outreach blockquote[lang="et"]').first().getAttribute('dir')==='ltr',locale,route,'Original quotation direction',null);
    }
   }
   const original=references[path];check(!original.description||data.description!==original.description,locale,route,'translated metadata description',data.description);
   const ref=new Set(original.texts),leaks=[...new Set(data.texts.filter(t=>ref.has(t)&&/[A-Za-z]{3}/.test(t)&&!localIdentity.has(t)))];if(leaks.length)issues.push({locale,route,kind:'unchanged-source',detail:leaks});
   const links=await page.locator('.desktop-nav .locale-switch').evaluateAll(es=>es.map(e=>e.getAttribute('href')));check(links.includes(path),locale,route,'English equivalent link',links);
   for(const width of [320,390,768,1024]){await page.setViewportSize({width,height:900});check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),locale,route,'overflow',width);const clipped=await clipping(page);check(!clipped.length,locale,route,'text-clipping',clipped);}await page.setViewportSize({width:1440,height:1000});review.push({route,...data});
  }
  await page.setViewportSize({width:1440,height:1000});await page.goto(base+localePath(locale,'/architecture'));
  const nextLocale=chosen.find(code=>code!==locale)??'en';const languageMenu=page.locator('.desktop-nav .language-menu');
  await languageMenu.locator(':scope > summary').focus();await page.keyboard.press('Enter');check(await languageMenu.evaluate(e=>e.open),locale,'/architecture','keyboard language menu',null);
  await languageMenu.locator('a[href="'+localePath(nextLocale,'/architecture')+'"]').click();await page.waitForURL(base+localePath(nextLocale,'/architecture'));
  check(await page.locator('html').getAttribute('lang')===htmlLanguages[nextLocale],locale,'/architecture','language change HTML',nextLocale);
  check(await page.locator('main').getAttribute('lang')===htmlLanguages[nextLocale],locale,'/architecture','language change content',nextLocale);
  await page.setViewportSize({width:390,height:844});await page.goto(base+localePath(locale,'/architecture'));const menu=page.locator('.mobile-menu');await menu.locator(':scope > summary').focus();await page.keyboard.press('Enter');check(await menu.evaluate(e=>e.open),locale,'/architecture','keyboard menu',null);await menu.locator('a[href="'+localePath(locale,'/research')+'"]').click();await page.waitForURL(base+localePath(locale,'/research'));
  const labReview=[];
  await page.goto(base+localePath(locale,'/'));await english.goto(base+'/');for(let i=0;i<6;i++){await page.locator('.scenario-button').nth(i).click();await english.locator('.scenario-button').nth(i).click();check(JSON.stringify(await page.locator('.meter-label span:last-child').allTextContents())===JSON.stringify(await english.locator('.meter-label span:last-child').allTextContents()),locale,'/','scenario scores',i);check(await page.locator('.verdict-pill').getAttribute('class')===await english.locator('.verdict-pill').getAttribute('class'),locale,'/','scenario verdict',i);check(await page.locator('.verdict-summary').innerText()!==await english.locator('.verdict-summary').innerText(),locale,'/','scenario translation',i);labReview.push({title:await page.locator('.verdict-card h3').innerText(),body:await page.locator('.verdict-card').innerText()});}
  for(const path of ['/','/research','/projects/chickens-no-cages','/projects/chickens-no-cages/rights']){await page.goto(base+localePath(locale,path));await page.evaluate(()=>document.fonts.ready);if(path==='/projects/chickens-no-cages'){await page.getByRole('searchbox').fill('Kruuse');check(await page.locator('#outreach details').count()===1,locale,path,'member search',null);await page.locator('#outreach details summary').click();}const scan=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();check(!scan.violations.length,locale,path,'accessibility',scan.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)})));}
  await page.goto(base+localePath(locale,'/projects/chickens-no-cages'));const allMembers=await directoryAtCurrentPage(page);
  check(JSON.stringify(allMembers.names)===JSON.stringify(originalDirectory.names),locale,'/projects/chickens-no-cages','all 101 directory entries',allMembers.names.length);
  const directoryEnglish=new Set(originalDirectory.texts),directoryLeaks=[...new Set(allMembers.texts.filter(text=>directoryEnglish.has(text)&&/[A-Za-z]{3}/.test(text)&&!localIdentity.has(text)))];
  check(!directoryLeaks.length,locale,'/projects/chickens-no-cages','all directory text translated',directoryLeaks);
  for(const scene of ['threshold-reception','room-deliberation','domestic-dispatch']){
   const asset='/proposal/'+locale.toLowerCase()+'/'+scene+'.svg';await page.goto(base+asset);await page.evaluate(()=>document.fonts.ready);
   const bounds=await page.evaluate(()=>{const root=document.documentElement,view=root.viewBox.baseVal;return [...root.querySelectorAll('text')].flatMap(node=>{const b=node.getBBox();return b.x< -1||b.y< -1||b.x+b.width>view.width+1||b.y+b.height>view.height+1?[{text:node.textContent,box:{x:b.x,y:b.y,width:b.width,height:b.height}}]:[];});});
   check(!bounds.length,locale,asset,'external SVG bounds',bounds);
  }
  const manifestResponse=await fetch(base+'/'+locale.toLowerCase()+'/manifest.webmanifest');
  check(manifestResponse.status===200,locale,'/','manifest',null);
  const manifest=await manifestResponse.json();
  check(manifest.lang===locale&&manifest.start_url===localePath(locale,'/'),locale,'/','manifest language and start URL',manifest);
  if(process.env.LOCALIZATION_REVIEW_DIR){fs.mkdirSync(process.env.LOCALIZATION_REVIEW_DIR,{recursive:true});fs.writeFileSync(process.env.LOCALIZATION_REVIEW_DIR+'/'+locale+'.md',cleanReadingCopy('# Proxy Society · '+languageNames[locale]+'\n\nStatus: local assistant translation/editorial review; not deployed. Source: 717bb25 and frozen multilingual inventory.\n\n'+review.map(p=>'## '+p.route+'\n\n'+p.markdown+'\n').join('\n')+'\n## Directory: all 101 public records\n\n'+allMembers.entries.join('\n\n---\n\n')+'\n\n## Interactive lab: all six states\n\n'+labReview.map(p=>'### '+p.title+'\n\n'+p.body+'\n').join('\n')));}
  report.push({locale,pages:review.length,issues:issues.filter(i=>i.locale===locale).length});console.log(JSON.stringify(report.at(-1)));
 }
 if(errors.length)issues.push({kind:'browser-errors',detail:errors});const path=process.env.LOCALIZATION_REPORT??join(tmpdir(),'proxy-society-language-audit.json');fs.mkdirSync(dirname(path),{recursive:true});fs.writeFileSync(path,JSON.stringify({report,issues},null,2)+'\n');console.log('Report: '+path+'; issues: '+issues.length);if(issues.length){console.error(JSON.stringify(issues,null,2));process.exitCode=1;}
}finally{await browser?.close();child.kill('SIGTERM');await delay(200);if(child.exitCode===null)child.kill('SIGKILL');}
