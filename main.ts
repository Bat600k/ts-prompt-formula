// Writes a reusable one-shot prompt formula for AI coding agents building TypeScript apps.
// Output: $MAKEFUN_OUTPUT_DIR/entry.txt (defaults to /output), capped at 1000 characters.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_CHARS = 1000;

const FORMULA: readonly string[] = [
  'ROLE: Senior TypeScript engineer. Build {APP}: {SPEC}. Stack: {STACK}. Out of scope: {NON_GOALS}.',
  '',
  'NON-NEGOTIABLE',
  '1. tsconfig strict, noUncheckedIndexedAccess, exactOptionalPropertyTypes; typescript-eslint strict-type-checked. Banned: any, `as` casts, `!`, @ts-ignore/expect-error, eslint-disable.',
  '2. Validate all outside input (env, HTTP, files, JSON) at the boundary with {VALIDATOR}. Return typed errors; never swallow one; no floating promises.',
  '3. Test every requirement: happy path, edge case, failure case.',
  '4. Gate, zero errors or warnings: {PM} run typecheck && lint && test && build',
  '',
  'LOOP',
  '- First list requirements as numbered acceptance checks; ask only about blockers.',
  '- Build in small slices. After each, run the gate; fix the root cause, never the test.',
  '- Last, reread the diff: no TODOs or dead code.',
  '',
  'DONE only when you paste: full gate output, {SMOKE_CMD} output from the built app, a requirement-to-test map, assumptions. If anything fails, say so. Never claim what you did not run.',
];

const text: string = FORMULA.join('\n');
const length: number = [...text].length;

if (length < 1 || length > MAX_CHARS || text.trim() === '') {
  console.error(`entry.txt would be ${length} characters; it must be 1-${MAX_CHARS}.`);
  process.exit(1);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), text, { encoding: 'utf8', mode: 0o644 });
console.log(`wrote ${length} characters to ${join(outDir, 'entry.txt')}`);
