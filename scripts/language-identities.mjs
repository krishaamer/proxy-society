import fs from 'node:fs';
import ts from 'typescript';
const readModule=async path=>import('data:text/javascript;base64,'+Buffer.from(ts.transpileModule(fs.readFileSync(path,'utf8'),{compilerOptions:{module:ts.ModuleKind.ESNext}}).outputText).toString('base64'));
const {chickenMembers}=await readModule('app/chicken-outreach-data.ts');
const {civicPortraits}=await readModule('app/chicken-portrait-rights.ts');
export const publicIdentities=new Set(['haam-pay','MISSING','Agent Check','yah.quest ↗','MODE: HUMAN_PROXY / v0.1','24 FPS','hello@proxysociety.org ↗','Jahu tn 14-219, Põhja-Tallinna linnaosa, 10415 Tallinn, Harju maakond, Estonia']);
const publicCoverage=JSON.parse(fs.readFileSync('research/chickens-no-cages/public-responses-2026-11-21.json','utf8'));
for(const item of publicCoverage.items)publicIdentities.add(item.publisher);
const ministryReply=JSON.parse(fs.readFileSync('research/chickens-no-cages/ministry-reply-2026-12-02.json','utf8'));
publicIdentities.add(ministryReply.item.publisher);
const ptaInspections=JSON.parse(fs.readFileSync('public/data/pta-inspections-2025-2026.json','utf8'));
publicIdentities.add(ptaInspections.item.publisher);
for(const member of chickenMembers){publicIdentities.add(member.name);if(member.publicResearch?.sourceTitle)publicIdentities.add(member.publicResearch.sourceTitle);if(member.quote){for(const k of ['sourceTitle','sourcePublisher','sourceAuthor'])if(member.quote[k])publicIdentities.add(member.quote[k]);if(member.quote.sourceAuthor)publicIdentities.add('· '+member.quote.sourceAuthor);}}
for(const portrait of Object.values(civicPortraits))for(const key of ['credit','attribution','license'])if(portrait[key])publicIdentities.add(portrait[key]);
const ast=ts.createSourceFile('lineage.tsx',fs.readFileSync('app/components/LineageTrail.tsx','utf8'),ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
function walk(n){if(ts.isPropertyAssignment(n)&&n.name.getText(ast)==='creator'&&ts.isStringLiteral(n.initializer)&&n.initializer.text!=='Korean educational media')publicIdentities.add(n.initializer.text);ts.forEachChild(n,walk);}walk(ast);
