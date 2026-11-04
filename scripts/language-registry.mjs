import fs from 'node:fs';
import ts from 'typescript';
const compile=path=>ts.transpileModule(fs.readFileSync(path,'utf8'),{compilerOptions:{module:ts.ModuleKind.ESNext}}).outputText;
const availability='data:text/javascript;base64,'+Buffer.from(compile('app/localization/availability.generated.ts')).toString('base64');
const registrySource=compile('app/localization/locales.ts').replace(/(["'])\.\/availability\.generated\1/,JSON.stringify(availability));
export const registry=await import('data:text/javascript;base64,'+Buffer.from(registrySource).toString('base64'));
