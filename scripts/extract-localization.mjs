import fs from 'node:fs';
import ts from 'typescript';

const files = {
  home: ['app/site-content.ts','app/components/SitePage.tsx'],
  projects: ['app/projects-data.ts','app/components/ProjectsIndex.tsx','app/components/ProjectsPreview.tsx','app/components/ProjectCasePage.tsx'],
  contact: ['app/components/ContactPage.tsx'],
  research: ['app/components/ResearchIndex.tsx','app/components/RelatedResearch.tsx'],
  etiquette: ['app/components/EtiquetteLab.tsx'],
  lineage: ['app/components/LineageTrail.tsx'],
  vari: ['app/components/VariFilmClub.tsx'],
  intent: ['app/(en)/human-intent/page.tsx'],
  architecture: ['app/(en)/architecture/page.tsx'],
  proposal: ['app/(en)/proposal/page.tsx','app/proposal/data.ts'],
  permeability: ['app/(en)/social-permeability/page.tsx'],
};
const decode = value => value.replace(/&(?:#(\d+)|#x([0-9a-f]+)|(\w+));/gi, (all,dec,hex,name) => dec || hex ? String.fromCodePoint(parseInt(dec||hex,dec?10:16)) : ({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' ',ldquo:'“',rdquo:'”',lsquo:'‘',rsquo:'’',ndash:'–',mdash:'—',hellip:'…'}[name]??all));
const excludedKeys = new Set(['id','href','slug','className','key','style','lang','locale','otherLocaleLabel','localeLabel','otherLocaleHref','verdict','disclosure','creator','source','year','number','medium']);
const output = {};
for (const [scope,paths] of Object.entries(files)) {
  const values = new Set();
  for (const path of paths) {
    const source = ts.createSourceFile(path,fs.readFileSync(path,'utf8'),ts.ScriptTarget.Latest,true,path.endsWith('.tsx')?ts.ScriptKind.TSX:ts.ScriptKind.TS);
    function visit(node) {
      if (ts.isJsxText(node) || ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
        const parent = node.parent;
        let value = node.text;
        if (ts.isJsxText(node)) value = decode(value);
        const normalized = value.replace(/\s+/g,' ').trim();
        let allowed = /[A-Za-z]/.test(normalized) && !/[\u3400-\u9fff]/.test(normalized);
        if (ts.isCallExpression(parent) && parent.expression.getText(source)==="getCatalog") allowed=false;
        if (ts.isImportDeclaration(parent) || ts.isExportDeclaration(parent) || ts.isLiteralTypeNode(parent)) allowed=false;
        if (ts.isJsxAttribute(parent) && !['alt','aria-label','title','placeholder'].includes(parent.name.text)) allowed=false;
        if (ts.isPropertyAssignment(parent) && excludedKeys.has(parent.name.getText(source))) allowed=false;
        if (/^(https?:|mailto:|\/\S|#|\.|[a-z]+(?:-[a-z]+)+$)/.test(normalized)) allowed=false;
        if (/^[a-zA-Z][a-zA-Z0-9_]*$/.test(normalized) && normalized.length<3) allowed=false;
        if (/^(use client|en|zh-TW|zh-Hant-TW|zh-Hant|et|delegate|human|care|low|context|high|current|direct|button|string|number|true|false)$/.test(normalized)) allowed=false;
        if (allowed) values.add(normalized);
      }
      ts.forEachChild(node,visit);
    }
    visit(source);
  }
  output[scope]=[...values];
}
fs.writeFileSync('writing/localization/source-strings.json',JSON.stringify(output,null,2)+'\n');
for(const [scope,values] of Object.entries(output)) console.log(`${scope}: ${values.length} strings, ${values.join(' ').split(/\s+/).length} words`);
