import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';

/**
 * The 1.0 documentation bar, enforced: everything the package exports has a doc comment, every
 * component's own props have one, and every component has an autodocs page in Storybook. A new
 * export or prop fails here until it is documented.
 */
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

// Props whose meaning is the same everywhere and needs no sentence of its own.
const SELF_EXPLANATORY = new Set(['className', 'children', 'as', 'aria-label']);

function storyFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) return storyFiles(file);
    return entry.name.endsWith('.stories.tsx') ? [file] : [];
  });
}

function loadExports() {
  const config = ts.readConfigFile(path.join(root, 'tsconfig.json'), ts.sys.readFile);
  const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, root);
  const program = ts.createProgram([path.join(root, 'src/index.ts')], { ...parsed.options, noEmit: true, skipLibCheck: true });
  const checker = program.getTypeChecker();
  const entry = checker.getSymbolAtLocation(program.getSourceFile(path.join(root, 'src/index.ts'))!)!;
  return { checker, symbols: checker.getExportsOfModule(entry) };
}

describe('exported API documentation', { timeout: 120_000 }, () => {
  const { checker, symbols } = loadExports();
  const resolved = symbols.map((symbol) => {
    const real = symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
    const declaration = real.declarations?.[0];
    return { name: symbol.name, real, declaration };
  });
  const documented = (symbol: ts.Symbol) => ts.displayPartsToString(symbol.getDocumentationComment(checker)).trim() !== '';

  it('exports something', () => {
    expect(resolved.length).toBeGreaterThan(50);
  });

  it('gives every export a doc comment', () => {
    const missing = resolved.filter(({ real }) => !documented(real)).map(({ name }) => name);
    expect(missing).toEqual([]);
  });

  it("documents every component's own props", () => {
    const missing: string[] = [];
    for (const { name, real, declaration } of resolved) {
      if (!declaration || !(real.flags & (ts.SymbolFlags.Function | ts.SymbolFlags.Variable)) || !/^[A-Z]/.test(name)) continue;
      const signature = checker.getTypeOfSymbolAtLocation(real, declaration).getCallSignatures()[0];
      const param = signature?.getParameters()[0];
      if (!param) continue;
      for (const prop of checker.getTypeOfSymbolAtLocation(param, declaration).getProperties()) {
        const origin = prop.declarations?.[0]?.getSourceFile().fileName ?? '';
        // Props inherited from React or the DOM are documented upstream.
        if (!origin || origin.includes('node_modules') || SELF_EXPLANATORY.has(prop.name)) continue;
        if (!documented(prop)) missing.push(`${name}.${prop.name}`);
      }
    }
    expect(missing).toEqual([]);
  });

  it('gives every component an autodocs page', () => {
    const stories = storyFiles(path.join(root, 'src')).map((file) => ({ dir: path.dirname(file), text: readFileSync(file, 'utf-8') }));
    const missing: string[] = [];
    for (const { name, real, declaration } of resolved) {
      if (!declaration || !(real.flags & (ts.SymbolFlags.Function | ts.SymbolFlags.Variable)) || !/^[A-Z]/.test(name)) continue;
      const dir = path.dirname(declaration.getSourceFile().fileName);
      if (!stories.some((story) => story.dir === dir && story.text.includes("'autodocs'"))) missing.push(name);
    }
    expect(missing).toEqual([]);
  });
});
