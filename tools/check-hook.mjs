/* Claude Code Stop hook (see .claude/settings.json): when Claude finishes a
   turn that left site files changed, runs tools/check.mjs. If it fails,
   exits 2 so Claude has to fix the problems before handing back.

   Runs the check only when the changed site files differ from the last run,
   so an unrelated turn costs nothing and a failure is reported once, never
   in a loop. Remembers that in .git/ (this computer only).

   Run by hand to try it:   node tools/check-hook.mjs < nul */

import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const SITE = ['index.html', 'guide.html', 'tob-guide.html', 'raids', 'data', 'images', 'tools/check.mjs'];
const git = (...args) => spawnSync('git', args, { cwd: ROOT, encoding: 'utf8' }).stdout || '';

/* Changed or new site files, relative to the last commit */
const changed = git('status', '--porcelain', '--untracked-files=all', '--', ...SITE)
  .split('\n').filter(Boolean).map(l => l.slice(3).replace(/^.* -> /, '').replace(/^"|"$/g, '')).sort();
if (!changed.length) process.exit(0);

const hash = createHash('sha256').update(git('rev-parse', 'HEAD'));
for (const f of changed) {
  hash.update(f);
  const p = ROOT + f;
  if (existsSync(p)) try { hash.update(readFileSync(p)); } catch {}
}
const print = hash.digest('hex');
const STATE = ROOT + git('rev-parse', '--git-path', 'claude-check-state').trim();
if (existsSync(STATE) && readFileSync(STATE, 'utf8') === print) process.exit(0);
writeFileSync(STATE, print);

const run = spawnSync(process.execPath, ['tools/check.mjs'], { cwd: ROOT, encoding: 'utf8', timeout: 150000 });
if (run.status === 0) process.exit(0);
process.stderr.write(`tools/check.mjs failed after your changes to ${changed.join(', ')}. Fix these before you finish:\n`
  + ((run.stdout || '') + (run.stderr || '') || String(run.error || 'no output')).trim().split('\n').slice(-60).join('\n') + '\n');
process.exit(2);
