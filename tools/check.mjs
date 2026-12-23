/* Checks the guide in headless Chrome. No dependencies - needs Node 22+ and Chrome.

   node tools/check.mjs
     Opens every raid x size x role x room (x mode) at every width, plus the
     hub. Fails (exit 1) on content WARNINGS, script errors, sideways scroll
     or an image that is named in the data but missing from disk. Sources
     still without a name are listed, but don't fail it.

   node tools/check.mjs shot <outdir> <width>x<height> <view> [<view> ...]
     Saves a PNG per view. A view is a URL relative to the repo root, e.g.
     "guide.html?raid=tob#4s-rdps-maiden" or "index.html". Add "full" after
     the size to capture the whole page instead of one screen.

   node tools/check.mjs sheet <out.png> <raid> <size> [<mode>]
     Draws the raid's spec sheet from the guide's own text (tools/spec-sheet.js).
   node tools/check.mjs sheet <out.png> <raid> <size> standards
     Draws its Procedure Standards sheet instead (text: tools/standards-<raid>.js).

   Uses Chrome, or Edge if there is no Chrome. Set CHROME to the browser's
   path if neither is found. */

import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const WIDTHS = [320, 360, 400, 560, 561, 800, 1280, 1599, 1600, 1800, 1920, 2560];
const ROOT = new URL('../', import.meta.url).href;
const sleep = ms => new Promise(r => setTimeout(r, ms));

const CHROME = [process.env.CHROME,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  /* Edge is the same engine and comes with Windows */
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome'].find(p => p && existsSync(p));

/* Own profile and a port Chrome picks itself, so two runs can't collide */
async function openBrowser() {
  if (!CHROME) throw new Error('Chrome not found - set CHROME to its path');
  const profile = mkdtempSync(join(tmpdir(), 'guide-check-'));
  const proc = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', '--no-first-run',
    `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
  let ws;
  const close = async () => {
    const gone = proc.exitCode !== null ? null : new Promise(r => proc.once('exit', r));
    try { ws.send(JSON.stringify({ id: 0, method: 'Browser.close' })); } catch { proc.kill(); }
    await Promise.race([gone, sleep(5000)]);
    try { rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }); } catch {}
  };
  try {
    const portFile = join(profile, 'DevToolsActivePort');
    let page;
    for (let i = 0; i < 120 && !page; i++) {
      await sleep(250);
      try {
        const port = readFileSync(portFile, 'utf8').split('\n')[0];
        page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === 'page');
      } catch {}
    }
    if (!page) throw new Error('Chrome did not start within 30s');
    ws = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((ok, bad) => { ws.onopen = ok; ws.onerror = bad; });
  } catch (e) { await close(); throw e; }

  const waiting = new Map(), errors = [];
  let id = 0, loaded = () => {};
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.method === 'Runtime.exceptionThrown') {
      const d = m.params.exceptionDetails;
      errors.push((d.exception && d.exception.description) || d.text);
    }
    if (m.method === 'Page.loadEventFired') loaded();
    if (waiting.has(m.id)) { waiting.get(m.id)(m); waiting.delete(m.id); }
  };
  const send = (method, params = {}) => new Promise((ok, bad) => {
    waiting.set(++id, m => m.error ? bad(new Error(`${method}: ${m.error.message}`)) : ok(m.result));
    ws.send(JSON.stringify({ id, method, params }));
  });
  await send('Page.enable');
  await send('Runtime.enable');

  const evaluate = async expression => {
    const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  };
  const size = (width, height) =>
    send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width <= 560 });
  /* about:blank first: a URL that differs only by #hash wouldn't reload */
  const go = async view => {
    for (const url of ['about:blank', new URL(view, ROOT).href]) {
      const done = new Promise(r => loaded = r);
      const nav = await send('Page.navigate', { url });
      if (nav.errorText) throw new Error(`${view}: ${nav.errorText}`);
      await Promise.race([done, sleep(10000)]);
    }
    // The guide loads its raid file after DOMContentLoaded
    for (let i = 0; i < 40; i++) {
      if (await evaluate(`!document.getElementById('main') || document.getElementById('main').childElementCount > 0`)) break;
      await sleep(50);
    }
    await evaluate(`Promise.all([document.fonts.ready, ...[...document.images].map(i => i.decode().catch(() => {}))]).then(() => new Promise(r => setTimeout(r, 500)))`);
  };
  return { send, evaluate, size, go, close, errors };
}

/* Runs inside the page: render every view at the current width, return the
   ones that scroll sideways. Sets the state directly: Chrome ignores hash
   changes after ~200 in quick succession, which would silently re-test one
   view. Anything not actually shown is reported. */
const SWEEP = `(() => {
  const bad = [], notShown = []; let count = 0;
  for (const [size, s] of Object.entries(raid.sizes)) for (const role of s.roles)
    for (const room of raid.rooms) for (const mode of (raid.modes || [{}])) {
      const view = [size, role, room.id, mode.id].filter(Boolean).join('-');
      applyState({ size, role, room: room.id, mode: mode.id }); render(); count++;
      const shown = [state.size, state.role, state.room, state.mode].filter(Boolean).join('-');
      if (shown !== view) notShown.push(view);
      const d = document.documentElement;
      if (d.scrollWidth > d.clientWidth) bad.push(view + ' (' + d.scrollWidth + ' > ' + d.clientWidth + ')');
    }
  return { bad, notShown, count };
})()`;

async function sweep(b) {
  const uncredited = [];
  const problems = [], layout = [];   // content problems print first
  let views = 0;
  await b.go('index.html');
  const raids = await b.evaluate('RAID_LIST.map(r => r.id)');
  for (const w of WIDTHS) {
    await b.size(w, 900);
    if (await b.evaluate('document.documentElement.scrollWidth > document.documentElement.clientWidth'))
      layout.push(`hub scrolls sideways at ${w}px`);
  }
  for (const id of raids) {
    await b.go(`guide.html?raid=${id}`);
    if (!await b.evaluate('!!raid')) { problems.push(`${id}: raid did not load`); continue; }
    for (const w of WIDTHS) {
      await b.size(w, 900);
      const r = await b.evaluate(SWEEP);
      views += r.count;
      for (const v of r.notShown) problems.push(`${id} ${v} could not be shown at ${w}px`);
      for (const v of r.bad) layout.push(`${id} ${v} scrolls sideways at ${w}px`);
    }
    const images = await b.evaluate(`[...RAID_LIST.flatMap(r => [r.art, r.logo]), ...raid.rooms.flatMap(r => [r.art, r.thumb, ...(r.sheets || []).map(s => s.url),
      ...r.sections.flatMap(s => s.blocks.flatMap(x => Object.values(x.slots || {})))]), ...Object.values(BOOKS).map(b => b.icon), ...Object.values(ICONS).flatMap(i => [iconSrc(i), iconSrc(i, true)])].filter(Boolean)`);
    for (const src of new Set(images)) if (!existsSync(new URL(src, ROOT))) problems.push(`missing image ${src}`);
    uncredited.push(...await b.evaluate(`Object.entries(raid.sources || { 'no sources': {} }).filter(([, s]) => !s.name).map(([k]) => raid.id + ' ' + k)`));
    for (const w of await b.evaluate('WARNINGS')) problems.push(`${id} warning: ${w}`);
  }
  for (const e of new Set(b.errors)) problems.push(`script error: ${e}`);
  problems.push(...layout);
  console.log(`${raids.length} raids, ${views} views checked across ${WIDTHS.length} widths`);
  if (uncredited.length) console.log(`To do - sources without a name: ${uncredited.join(', ')}`);
  if (!problems.length) return console.log('OK - no warnings, script errors, missing images or sideways scroll');
  console.log(`${problems.length} problem(s):`);
  for (const p of problems.slice(0, 50)) console.log('  ' + p);
  if (problems.length > 50) console.log(`  ... and ${problems.length - 50} more`);
  process.exitCode = 1;
}

async function shots(b, [outdir, dims, ...views]) {
  const full = views[0] === 'full' && views.shift();
  const [w, h] = (dims || '').split('x').map(Number);
  if (!outdir || !w || !h || !views.length) throw new Error('Usage: shot <outdir> <width>x<height> [full] <view> ...');
  mkdirSync(outdir, { recursive: true });
  await b.size(w, h);
  for (const v of views) {
    await b.go(v);
    const { data } = await b.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: !!full });
    const file = resolve(outdir, `${v.replace(/[^a-z0-9]+/gi, '_')}-${w}.png`);
    writeFileSync(file, Buffer.from(data, 'base64'));
    console.log(file);
  }
}

async function sheet(b, [out, id, size, mode = '']) {
  if (!out || !id || !size) throw new Error('Usage: sheet <out.png> <raid> <size> [<mode>]');
  const std = mode === 'standards';
  const options = std ? `{ size: '${size}', standards: ${readFileSync(new URL(`standards-${id}.js`, import.meta.url), 'utf8')} }` : JSON.stringify({ size, mode });
  const screen = height => b.send('Emulation.setDeviceMetricsOverride', { width: std ? 1840 : 1440, height, deviceScaleFactor: 2, mobile: false });
  await screen(900);
  await b.go(`guide.html?raid=${id}`);
  const code = readFileSync(new URL('spec-sheet.js', import.meta.url), 'utf8');
  await screen(await b.evaluate(`${code}(${options})`));
  const warnings = await b.evaluate('WARNINGS');
  if (warnings.length || b.errors.length) throw new Error([...warnings, ...b.errors].join('\n'));
  const { data } = await b.send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(out, Buffer.from(data, 'base64'));
  console.log(resolve(out));
}

const [cmd, ...args] = process.argv.slice(2);
const COMMANDS = { shot: shots, sheet };
if (cmd && !COMMANDS[cmd]) { console.error(`Unknown command "${cmd}" - see the top of tools/check.mjs`); process.exit(2); }
const browser = await openBrowser();
try { await (cmd ? COMMANDS[cmd](browser, args) : sweep(browser)); }
catch (e) { console.error(e.message); process.exitCode = 1; }
finally { await browser.close(); }
