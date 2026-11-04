/** Additional text discovered by comparing real rendered pages with English.
 * The original indexed inventory remains immutable for in-progress translators. */
import fs from 'node:fs';
import ts from 'typescript';
if(fs.existsSync('writing/localization/supplemental-source.json'))throw Error('Frozen supplemental inventory already exists. Version additional source strings instead of overwriting translated indices.');
const frozen=JSON.parse(fs.readFileSync('writing/localization/multilingual-source.json'));
const keys=new Set(Object.values(frozen).flat());
const moduleFor=async path=>import('data:text/javascript;base64,'+Buffer.from(ts.transpileModule(fs.readFileSync(path,'utf8'),{compilerOptions:{module:ts.ModuleKind.ESNext}}).outputText).toString('base64'));
const {chickenMembers}=await moduleFor('app/chicken-outreach-data.ts');
const {chickenLatestCopy}=await moduleFor('app/chicken-legislation.ts');
const extra=[];for(const member of chickenMembers){if(member.quote?.context)extra.push(member.quote.context);for(const action of member.actions)if(action.detail)extra.push(action.detail);}
extra.push(...Object.values(chickenLatestCopy.en).filter(v=>typeof v==='string'));
const uncovered=[...new Set(extra)].filter(value=>!keys.has(value));
const controls=['Korean educational media','SYS: ONLINE / FIELD: OPEN','SYS: PROXY SOCIETY / FIELD: SOCIETAL HARNESS','SYS: PROXY SOCIETY / FIELD: BUILT ENVIRONMENT','SYS: PROXY SOCIETY / FIELD: SOCIAL SPACE'];
fs.writeFileSync('writing/localization/supplemental-source.json',JSON.stringify([...uncovered,...controls],null,2)+'\n');
console.log('Supplemental strings:',uncovered.length+controls.length);
