import { readFile, access } from 'node:fs/promises';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { resolve as resolvePath, extname } from 'node:path';
import ts from 'typescript';

export async function resolve(specifier, context, nextResolve) {
  const local = specifier.startsWith('@/')
    ? pathToFileURL(resolvePath('src', specifier.slice(2))).href
    : specifier.startsWith('.') && context.parentURL && !context.parentURL.includes('/node_modules/')
      ? new URL(specifier, context.parentURL).href : null;
  if (local && !extname(new URL(local).pathname)) {
    for (const suffix of ['.ts', '.tsx', '/index.ts', '/index.tsx']) {
      try { await access(fileURLToPath(local + suffix)); return { url: local + suffix, shortCircuit: true }; }
      catch { /* Try next source extension; preserve native error if none exists. */ }
    }
  }
  return nextResolve(specifier, context);
}
export async function load(url, context, nextLoad) {
  if (url.startsWith('file:') && url.endsWith('.json') && url.includes('/src/')) {
    const source = await readFile(fileURLToPath(url), 'utf8');
    return { format: 'module', shortCircuit: true, source: `export default ${source};` };
  }
  if (url.startsWith('file:') && /\.tsx?$/.test(url) && !url.includes('/node_modules/')) {
    const source = await readFile(fileURLToPath(url), 'utf8');
    return { format: 'module', shortCircuit: true, source: ts.transpileModule(source, {
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX },
      fileName: fileURLToPath(url),
    }).outputText };
  }
  return nextLoad(url, context);
}
