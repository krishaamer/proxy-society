import fs from 'node:fs';
import ts from 'typescript';
// Existing value arrays depend on this exact ordering. A new inventory must be versioned.
if(fs.existsSync('writing/localization/multilingual-source.json'))throw Error('Frozen multilingual inventory already exists. Create a versioned inventory for source changes; do not overwrite translated indices.');
const extra={
 common:['app/components/SiteHeader.tsx','app/localization/RootFrame.tsx',...['page.tsx','contact/page.tsx','projects/page.tsx','research/page.tsx','vari/page.tsx','human-intent/page.tsx','architecture/page.tsx','proposal/page.tsx','social-permeability/page.tsx','projects/chickens-no-cages/rights/page.tsx'].map(p=>'app/(en)/'+p)],
 civic:['app/components/ChickenOutreachTracker.tsx','app/components/ChickenLegalNotice.tsx','app/components/ChickenLegislativeUpdate.tsx','app/components/ProjectCasePage.tsx','app/chicken-legislation.ts','app/chicken-portrait-rights.ts'],
};
const excluded=new Set(['id','href','slug','className','key','style','lang','locale','home','alternative','alternativeLabel','otherLocaleLabel','localeLabel','otherLocaleHref','year','number','medium','dateTime','date','eventDate','publishedAt','motion','recordDate','checkedAt']);
const decode=s=>s.replaceAll('&ldquo;','“').replaceAll('&rdquo;','”').replaceAll('&amp;','&').replaceAll('&apos;',"'");
let output={};
for(const [scope,paths] of Object.entries(extra)){
 const strings=new Set();for(const path of paths){
  const ast=ts.createSourceFile(path,fs.readFileSync(path,'utf8'),ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
  function walk(n){
   if(ts.isVariableDeclaration(n)&&['quoteContextEt','quoteContextZh'].includes(n.name.getText(ast)))return;
   if(ts.isPropertyAssignment(n)&&['et','"et"','"zh-TW"','"zh-TW"','zh'].includes(n.name.getText(ast)))return;
   if(ts.isImportDeclaration(n)||ts.isExportDeclaration(n)||ts.isTypeNode(n))return;
   if(ts.isJsxText(n)||ts.isStringLiteral(n)||ts.isNoSubstitutionTemplateLiteral(n)){
    const p=n.parent,v=decode(n.text).replace(/\s+/g,' ').trim();
    let keep=/[A-Za-z]/.test(v)&&!/[\u3400-\u9fff]/.test(v)&&!(/^(https?:|mailto:|\/\S|#|\.|[a-z]+(?:-[a-z]+)+$)/.test(v));
    if(ts.isPropertyAssignment(p)&&excluded.has(p.name.getText(ast)))keep=false;
    if(ts.isJsxAttribute(p)&&!['alt','aria-label','title','placeholder','label'].includes(p.name.getText(ast)))keep=false;
    if(ts.isLiteralTypeNode(p)||/^(en|et|zh-TW|zh-Hant-TW|use client|_blank|noreferrer|noopener noreferrer|all|quote|unknown|action|not_contacted|contacted|replied|button|search|polite|status|group|string|number|desc|title|main|text)$/.test(v))keep=false;
    if(keep)strings.add(v);
   }ts.forEachChild(n,walk);
  }walk(ast);
 }output[scope]=[...strings];
}
const dataAst=ts.createSourceFile('data.ts',fs.readFileSync('app/chicken-outreach-data.ts','utf8'),ts.ScriptTarget.Latest,true);
function dataStrings(n){if(ts.isPropertyAssignment(n)&&['context','detail'].includes(n.name.getText(dataAst))&&ts.isStringLiteral(n.initializer))output.civic.push(n.initializer.text.replace(/\s+/g,' ').trim());ts.forEachChild(n,dataStrings);}dataStrings(dataAst);
// Explicit source strings used in layout and language selection.
output.common.push('Language','Choose language','Available languages','Current language','Home','Projects','Research','Cinema','Contact','Menu','Primary navigation','Proxy Society home','HUMAN / AGENT / SOCIETY','Skip to main content','AI Agent Etiquette','On this page');
for(const scope of ['home','projects','contact','research','etiquette','lineage','vari','intent','architecture','proposal','permeability'])output[scope]=Object.keys(JSON.parse(fs.readFileSync(`app/localization/et/${scope}.json`)));
for(const key of Object.keys(output))output[key]=[...new Set(output[key])];
const covered=new Set(Object.entries(output).filter(([scope])=>scope!=='common').flatMap(([,keys])=>keys));
output.common=output.common.filter(key=>!covered.has(key));
fs.writeFileSync('writing/localization/multilingual-source.json',JSON.stringify(output,null,2)+'\n');
for(const [scope,strings] of Object.entries(output))console.log(scope,strings.length,strings.join(' ').split(/\s+/).length);
