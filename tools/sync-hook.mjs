/* Claude Code SessionStart hook (see .claude/settings.json): when a session
   opens, brings this computer up to date with GitHub - the site (git pull)
   and, if this computer has it, the private notes repo in .notes/
   (tools/notes-setup.ps1). Only fast-forwards: it never merges or
   overwrites, and never stops the session. If something can't be pulled,
   it says so and Claude tells the user.

   Run by hand to try it:   node tools/sync-hook.mjs < nul */

import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const env = { ...process.env, GIT_TERMINAL_PROMPT: '0', GCM_INTERACTIVE: 'never' };

function pull(label, args) {
  const r = spawnSync('git', [...args, 'pull', '--ff-only', '-q'], { cwd: ROOT, env, encoding: 'utf8', timeout: 45000 });
  if (r.status === 0) return { ok: true, text: `${label}: up to date with GitHub.` };
  const why = ((r.stderr || '') + (r.stdout || '') || String(r.error || 'no output')).trim().split('\n').slice(-4).join(' ');
  return { ok: false, text: `${label}: could not pull (${why}).` };
}

const results = [pull('Site', [])];
if (existsSync(ROOT + '.notes')) results.push(pull('Notes', ['--git-dir=.notes', '--work-tree=.']));
else results.push({ ok: false, text: 'Notes: this computer has no .notes repo yet; run tools/notes-setup.ps1 once.' });

const bad = results.filter(r => !r.ok);
const summary = results.map(r => r.text).join(' ');
process.stdout.write(JSON.stringify({
  ...(bad.length ? { systemMessage: 'Sync at start: ' + bad.map(r => r.text).join(' ') } : {}),
  hookSpecificOutput: {
    hookEventName: 'SessionStart',
    additionalContext: 'Start-of-session sync (git pull for the site and the notes): ' + summary
      + (bad.length ? ' Tell the user what failed, in plain words, before starting work.' : ''),
  },
}));
