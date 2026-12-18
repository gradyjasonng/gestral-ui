export interface DocsExample {
  /** The code inside the fence. */
  code: string;
  /** 1-based line of the opening fence, for error messages. */
  line: number;
}

/**
 * The `tsx` code blocks in a Markdown or MDX source whose fence is marked `check`
 * (` ```tsx check `, indented or not). Only marked blocks are type-checked: an unmarked block may be a fragment, and
 * marking one is the author's promise that it is a complete, working example.
 */
export function extractCheckedExamples(source: string): DocsExample[] {
  const examples: DocsExample[] = [];
  const lines = source.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const open = lines[i].match(/^(\s*)```tsx\s+check\s*$/);
    if (!open) continue;
    const start = i + 1;
    let end = start;
    while (end < lines.length && !lines[end].trimStart().startsWith('```')) end++;
    if (end === lines.length) throw new Error(`Unclosed \`\`\`tsx check block starting at line ${i + 1}`);
    // A fence inside a list item is indented; drop that indent so the code is what the reader copies.
    const indent = open[1];
    const body = lines.slice(start, end).map((line) => (line.startsWith(indent) ? line.slice(indent.length) : line));
    examples.push({ code: body.join('\n') + '\n', line: i + 1 });
    i = end;
  }
  return examples;
}
