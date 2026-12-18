import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';
import { extractCheckedExamples } from './docsExamples';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const PACKAGE = '@gradyjasonng/gestral-ui';

describe('extractCheckedExamples', () => {
  it('returns only tsx blocks marked check, with their line', () => {
    const source = ['intro', '```tsx', 'const a = 1;', '```', '```tsx check', 'const b = 2;', '```', '```css', 'a {}', '```'].join('\n');
    expect(extractCheckedExamples(source)).toEqual([{ code: 'const b = 2;\n', line: 5 }]);
  });

  it('reads a block inside a list item and drops its indent', () => {
    const source = ['- item', '  ```tsx check', '  const a = {', '    b: 1,', '  };', '  ```', '- next'].join('\n');
    expect(extractCheckedExamples(source)).toEqual([{ code: 'const a = {\n  b: 1,\n};\n', line: 2 }]);
  });

  it('fails on a block that is never closed', () => {
    expect(() => extractCheckedExamples('```tsx check\nconst a = 1;')).toThrow(/Unclosed/);
  });
});

/** The docs files that may hold checked examples. */
function docsSources() {
  const docs = readdirSync(path.join(root, 'src/docs'))
    .filter((name) => name.endsWith('.mdx'))
    .map((name) => path.join('src/docs', name));
  return [...docs, 'README.md'];
}

describe('docs examples', () => {
  // Every ```tsx check block in the docs is compiled as its own file, importing the package by name,
  // so a renamed prop or export fails here instead of in a reader's editor.
  it('type-check against the library source', { timeout: 120_000 }, () => {
    const virtual = new Map<string, string>();
    const origin = new Map<string, string>();
    for (const file of docsSources()) {
      const examples = extractCheckedExamples(readFileSync(path.join(root, file), 'utf-8'));
      examples.forEach((example, index) => {
        const name = path.join(root, '.docs-check', `${path.basename(file).replace(/\W/g, '-')}-${index}.tsx`);
        virtual.set(name, example.code);
        origin.set(name, `${file}:${example.line}`);
      });
    }
    // Examples may import packages the repo does not depend on. A stub stands in for each, shaped
    // like the real thing's anchor component, so the example is still checked against our API.
    const stubs = path.join(root, '.docs-check', 'stubs.d.ts');
    virtual.set(
      stubs,
      `declare module 'next/link' {
  import type { AnchorHTMLAttributes, RefAttributes } from 'react';
  const Link: React.ForwardRefExoticComponent<AnchorHTMLAttributes<HTMLAnchorElement> & RefAttributes<HTMLAnchorElement>>;
  export default Link;
}
`,
    );

    // Guards the extractor: the docs have checked examples, so finding none means the markers broke.
    expect(virtual.size).toBeGreaterThan(1);

    const config = ts.readConfigFile(path.join(root, 'tsconfig.json'), ts.sys.readFile);
    const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, root);
    const options: ts.CompilerOptions = {
      ...parsed.options,
      noEmit: true,
      skipLibCheck: true,
      declaration: false,
      declarationMap: false,
      sourceMap: false,
      rootDir: root,
      paths: { ...parsed.options.paths, [PACKAGE]: ['./src/index.ts'] },
      pathsBasePath: root,
    };
    const host = ts.createCompilerHost(options);
    const { fileExists, readFile, getSourceFile } = host;
    host.fileExists = (file) => virtual.has(file) || fileExists(file);
    host.readFile = (file) => virtual.get(file) ?? readFile(file);
    host.getSourceFile = (file, languageVersion, ...rest) =>
      virtual.has(file)
        ? ts.createSourceFile(file, virtual.get(file)!, languageVersion, true, ts.ScriptKind.TSX)
        : getSourceFile(file, languageVersion, ...rest);

    const program = ts.createProgram([...virtual.keys()], options, host);
    const problems: string[] = [];
    for (const file of [...virtual.keys()].filter((name) => name !== stubs)) {
      const source = program.getSourceFile(file)!;
      for (const d of [...program.getSyntacticDiagnostics(source), ...program.getSemanticDiagnostics(source)]) {
        const { line } = source.getLineAndCharacterOfPosition(d.start ?? 0);
        problems.push(`${origin.get(file)} (+${line + 1}): ${ts.flattenDiagnosticMessageText(d.messageText, '\n')}`);
      }
    }
    expect(problems).toEqual([]);
  });
});
