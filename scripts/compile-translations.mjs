/** Compile complete, reviewed value arrays into server-side scope catalogs.
 * An incomplete language is never advertised as a translation. */
import fs from 'node:fs';
import crypto from 'node:crypto';
const source=JSON.parse(fs.readFileSync('writing/localization/multilingual-source.json'));
const expectedHash='0c9764a3d490c61ecc2650fa8cdee9cba8fa78aff01063cf4b1c79791ec814d2';
if(crypto.createHash('sha256').update(fs.readFileSync('writing/localization/multilingual-source.json')).digest('hex')!==expectedHash)throw Error('Translation source changed: version the inventory before compiling.');
fs.mkdirSync('app/localization/catalogs',{recursive:true});
const registry=fs.readFileSync('app/localization/locales.ts','utf8').split('export const languagePlan = [')[1].split('] as const;')[0];
const requested=[...registry.matchAll(/\["([^"]+)",/g)].map(match=>match[1]).filter(code=>!['en','et','zh-TW'].includes(code));
const complete=[],incomplete=[];
const supplementalBytes=fs.readFileSync('writing/localization/supplemental-source.json');
if(crypto.createHash('sha256').update(supplementalBytes).digest('hex')!=='d65b6547b6291e8cf786b045dd35ea28a919fdac240ee8a7843dc7154758007b')throw Error('Supplemental source changed: version the inventory before compiling.');
const supplement=JSON.parse(supplementalBytes);
const assetKeys=['ENTRY','NEGOTIATION','PROXY','MIXED ASSEMBLY / PLAN','SHARED FIELD','HOME / SELECTIVE ATTENTION'];
const preservedProse=new Set(['Jahu tn 14-219, Põhja-Tallinna linnaosa, 10415 Tallinn, Harju maakond, Estonia']);
for(const file of fs.readdirSync('app/localization/et').filter(f=>f.endsWith('.json')))for(const [key,value] of Object.entries(JSON.parse(fs.readFileSync('app/localization/et/'+file))))if(key===value)preservedProse.add(key);
const protectedTokens=['828','970','899','80679069','FI306','x402','ALLOW','ASK','DENY','TRACE_ID'];
const xml=value=>value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
for(const file of fs.readdirSync('app/localization/drafts').filter(f=>f.endsWith('.json')).sort()){
 const code=file.slice(0,-5);if(!requested.includes(code))throw Error('Unregistered translation: '+code);let draft;try{draft=JSON.parse(fs.readFileSync('app/localization/drafts/'+file));}catch{incomplete.push(code+': invalid/in-progress JSON');continue;}
 const issues=[];
 for(const [scope,keys] of Object.entries(source)){
  if(!Array.isArray(draft[scope])||draft[scope].length!==keys.length)issues.push(`${scope}: expected ${keys.length}, got ${draft[scope]?.length??0}`);
  else draft[scope].forEach((value,i)=>{
   if(typeof value!=='string'||!value.trim()){issues.push(`${scope}[${i}]: empty translation`);return;}
   const key=keys[i];
   if(key.split(/\s+/).length>=8&&key===value&&!preservedProse.has(key))issues.push(`${scope}[${i}]: unchanged prose`);
   for(const token of protectedTokens)if(new RegExp('\\b'+token+'\\b').test(key)&&!value.includes(token))issues.push(`${scope}[${i}]: missing identifier ${token}`);
  });
 }
 let extra,assets;
 try{extra=JSON.parse(fs.readFileSync('app/localization/supplemental/'+code+'.json'));if(!Array.isArray(extra)||extra.length!==supplement.length||extra.some(v=>typeof v!=='string'||!v.trim()))issues.push('supplement incomplete');}catch{issues.push('supplement missing');}
 try{assets=JSON.parse(fs.readFileSync('app/localization/assets/'+code+'.json'));if(assetKeys.some(k=>typeof assets[k]!=='string'||!assets[k].trim()))issues.push('SVG labels incomplete');}catch{issues.push('SVG labels missing');}
 if(!fs.existsSync('writing/localization/reviews/'+code+'.md'))issues.push('editorial review missing');
 if(issues.length){incomplete.push(code+': '+issues.join('; '));continue;}
 const catalog=Object.fromEntries(Object.entries(source).map(([scope,keys])=>[scope,Object.fromEntries(keys.map((key,i)=>[key,draft[scope][i]]))]));
 const extraCatalog=Object.fromEntries(supplement.map((key,i)=>[key,extra[i]]));
 for(const scope of Object.values(catalog))for(const key of Object.keys(scope))if(key in extraCatalog)scope[key]=extraCatalog[key];
 Object.assign(catalog.common,extraCatalog);
 fs.writeFileSync(`app/localization/catalogs/${code}.json`,JSON.stringify(catalog,null,2)+'\n');
 const lookup=Object.assign({},...Object.values(catalog));
 let scriptFont='';
 if(['ar','hi'].includes(code)){
  const manifest=JSON.parse(fs.readFileSync('public/fonts/diagram-subsets.json'))[code];
  const text=assetKeys.map(key=>assets[key]).join('\n');
  if(!manifest||crypto.createHash('sha256').update(text).digest('hex')!==manifest.textSha256)throw Error(code+': regenerate diagram font coverage with scripts/subset-script-diagram-fonts.py');
  const bytes=fs.readFileSync('public/fonts/'+manifest.file);
  if(crypto.createHash('sha256').update(bytes).digest('hex')!==manifest.fontSha256)throw Error(code+': diagram font hash mismatch');
  scriptFont=`<defs><style>@font-face{font-family:ProxyDiagram;src:url(data:font/woff2;base64,${bytes.toString('base64')}) format('woff2');font-weight:400}text{font-family:ProxyDiagram,sans-serif}</style></defs>`;
 }
 // Translate labels and supply localized SVG titles/descriptions from reviewed prose.
 const scenes={
  'threshold-reception':['Threshold / reception','Section diagram of a reception threshold shared by humans and proxies'],
  'room-deliberation':['Room of deliberation','Plan diagram of a room mixing human and proxy participation'],
  'domestic-dispatch':['Domestic dispatch','Section diagram of a person at home dispatching proxies into external systems'],
 };
 const pathCode=code.toLowerCase();
 const svgDirectory=`public/proposal/${pathCode}`;fs.mkdirSync(svgDirectory,{recursive:true});
 for(const [name,[titleKey,descKey]] of Object.entries(scenes)){
  let svg=fs.readFileSync(`public/proposal/${name}.svg`,'utf8').replace(/<(title|desc)[^>]*>[\s\S]*?<\/\1>/g,'');
  svg=svg.replace(/<svg([^>]*)>/,(_,attrs)=>`<svg${attrs.replace(/\s(?:role|aria-labelledby)="[^"]*"/g,'')} role="img" aria-labelledby="title desc" xml:lang="${code}"><title id="title">${xml(lookup[titleKey]??titleKey)}</title><desc id="desc">${xml(lookup[descKey]??descKey)}</desc>`);
  svg=svg.replace('</desc>','</desc>'+scriptFont);
  svg=svg.replace(/<text([^>]*)>([^<]*)<\/text>/g,(_,attrs,text)=>{
   const translated=assets[text]??lookup[text]??text;
   const x=Number(attrs.match(/\bx="([\d.]+)"/)?.[1]??0),font=Number(attrs.match(/font-size="([\d.]+)"/)?.[1]??10);
   const width=name==='threshold-reception'?(x<100?130:x<300?160:112):name==='room-deliberation'?(x>200?220:450):440;
   const factor=['ja','ko','zh-CN'].includes(code)?1.05:0.65;
   const fit=!['ar','hi'].includes(code)&&translated.length*font*factor>width?` textLength="${width}" lengthAdjust="spacingAndGlyphs"`:'';
   const script=code==='ar'?' direction="rtl" unicode-bidi="isolate" text-anchor="end" style="font-family:ProxyDiagram,Tahoma,Arial,sans-serif;letter-spacing:0"':code==='hi'?' style="font-family:ProxyDiagram,Mangal,sans-serif;letter-spacing:0"':'';
   return `<text${attrs}${fit}${script}>${xml(translated)}</text>`;
  });
  fs.writeFileSync(`${svgDirectory}/${name}.svg`,svg);
 }
 const manifestDirectory=`public/${pathCode}`;fs.mkdirSync(manifestDirectory,{recursive:true});
 fs.writeFileSync(`${manifestDirectory}/manifest.webmanifest`,JSON.stringify({name:'Proxy Society',short_name:'Proxy Society',lang:code,...(code==='ar'?{dir:'rtl'}:{}),description:lookup['AI acts for us now. What is polite?']??'Proxy Society',start_url:`/${pathCode}`,scope:`/${pathCode}`,display:'standalone',background_color:'#05050a',theme_color:'#05050a',icons:[{src:'/favicon.svg',sizes:'any',type:'image/svg+xml'}]},null,2)+'\n');
 complete.push(code);
}
fs.writeFileSync('app/localization/availability.generated.ts','// Generated by scripts/compile-translations.mjs. Complete, reviewed catalogs only.\nexport const completedTranslations = '+JSON.stringify(complete)+' as const;\n');
fs.writeFileSync('app/localization/catalogs.generated.ts','// Generated by scripts/compile-translations.mjs. Server imports only.\n'+complete.map((code,i)=>`import catalog${i} from "./catalogs/${code}.json";`).join('\n')+'\nexport const compiledCatalogs:Record<string,Record<string,Record<string,string>>> = {'+complete.map((code,i)=>JSON.stringify(code)+':catalog'+i).join(',')+'};\n');
const missing=requested.filter(code=>!complete.includes(code));
console.log(JSON.stringify({complete,incomplete,missing},null,2));
if((process.argv.includes('--strict')&&incomplete.length)||(process.argv.includes('--all-requested')&&missing.length))process.exitCode=1;
