import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { extractDigest } from './extractDigest';

describe('extractDigest', () => {
  it('joins every marked region in order and drops the rest', () => {
    const md = 'intro\n<!-- digest:start -->\nA\n<!-- digest:end -->\nmiddle\n<!-- digest:start -->\nB\n<!-- digest:end -->\n';
    const digest = extractDigest(md);
    expect(digest).toContain('A\n\nB');
    expect(digest).not.toContain('intro');
    expect(digest).not.toContain('middle');
  });

  it('fails when DESIGN.md has no marked region', () => {
    expect(() => extractDigest('# no markers')).toThrow(/digest:start/);
  });

  it('digests the real DESIGN.md: the three tiers and the theming inputs', () => {
    const digest = extractDigest(readFileSync(new URL('../../DESIGN.md', import.meta.url), 'utf-8'));
    for (const heading of ['### Laws', '### Defaults', '### Suggestions', '### Theming']) {
      expect(digest).toContain(heading);
    }
    expect(digest).toContain('`--brand`');
  });
});
