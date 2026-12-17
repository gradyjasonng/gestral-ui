const DIGEST_REGION = /<!-- digest:start -->\n([\s\S]*?)<!-- digest:end -->/g;

const DIGEST_HEADER = `# Gestral UI rules

Generated from \`DESIGN.md\` at build time. Do not edit by hand. The full reference is \`DESIGN.md\` in the repository.

`;

/**
 * Builds the consumer-facing rules digest (exported as \`./rules\`) from DESIGN.md: every
 * region wrapped in \`<!-- digest:start -->\` and \`<!-- digest:end -->\`, in order. DESIGN.md
 * stays the single home of each rule; consumers include this file instead of copying it.
 */
export function extractDigest(designMarkdown: string): string {
  const regions = Array.from(designMarkdown.matchAll(DIGEST_REGION), (match) => match[1].trim());
  if (regions.length === 0) {
    throw new Error('DESIGN.md has no <!-- digest:start --> ... <!-- digest:end --> region.');
  }
  return `${DIGEST_HEADER}${regions.join('\n\n')}\n`;
}
