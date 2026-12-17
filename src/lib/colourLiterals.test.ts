import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';

/** Law 1 (DESIGN.md): component code never contains a colour literal. Tokens are where colours are defined. */
const SRC = new URL('..', import.meta.url).pathname;
const ALLOWED = new Set(['styles/tokens.css', 'styles/generated.css']);
const COLOUR_LITERAL = /#[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3}(?:[0-9a-fA-F]{2})?)?\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\(/;

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(path);
    const isCode = /\.(?:ts|tsx|css)$/.test(entry.name);
    const isExempt = /\.(?:stories|test)\.tsx?$/.test(entry.name);
    return isCode && !isExempt ? [path] : [];
  });
}

describe('colour literals', () => {
  it('appear only in the token files', () => {
    const offenders = sourceFiles(SRC)
      .filter((file) => !ALLOWED.has(relative(SRC, file)))
      .flatMap((file) =>
        readFileSync(file, 'utf-8')
          .split('\n')
          .flatMap((line, index) => (COLOUR_LITERAL.test(line) ? [`${relative(SRC, file)}:${index + 1}  ${line.trim()}`] : [])),
      );
    expect(offenders).toEqual([]);
  });
});
