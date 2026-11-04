/** Optional on-device language-ID check. This detects language mix-ups, not
 * grammatical quality or the accuracy of a translation. Requires the companion
 * Swift program compiled against Apple's NaturalLanguage framework. */
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
const records=[];
for(const file of fs.readdirSync('app/localization/catalogs').filter(f=>f.endsWith('.json'))){
 const locale=file.slice(0,-5),catalog=JSON.parse(fs.readFileSync('app/localization/catalogs/'+file));
 for(const [scope,strings] of Object.entries(catalog)){
  const text=Object.entries(strings).filter(([source,target])=>source!==target&&target.length>20).map(([,target])=>target).join('\n').slice(0,5000);
  if(text.length>100)records.push({locale:locale+'/'+scope,text});
 }
}
const output=JSON.parse(execFileSync(process.env.LANGUAGE_ID_BINARY??'/private/tmp/proxy-language-id',[],{input:JSON.stringify(records),maxBuffer:4*1024*1024}).toString());
const report={method:'Apple NaturalLanguage, on-device language identification; not a translation-quality score',records:output,unsupported:output.filter(row=>!row.expectedSupported),mismatches:output.filter(row=>row.expectedSupported&&row.detected!==row.locale.split('/')[0])};
fs.writeFileSync('/private/tmp/proxy-society-language-identification.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({scopes:output.length,unsupportedLocales:[...new Set(report.unsupported.map(row=>row.locale.split('/')[0]))],mismatches:report.mismatches},null,2));
