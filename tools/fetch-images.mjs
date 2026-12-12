/* Downloads boss and weapon art from the OSRS Wiki into images/source/.
   Run it yourself, once:   node tools/fetch-images.mjs

   Goes one file at a time with a pause, skips what it already has, and only
   uses plain image addresses. Files it can't find are listed at the end:
   save those by hand into images/source/ under the name shown.

   The artwork is Jagex's. images/source/ is git-ignored; the site uses
   smaller copies made from it, with a credit line. */

import { existsSync, mkdirSync, writeFileSync } from 'node:fs';

const SITE = process.env.WIKI || 'https://oldschool.runescape.wiki/images/';
const OUT = new URL('../images/source/', import.meta.url);

const ART = {
  'tob-logo': 'Theatre of Blood logo', 'tob-maiden': 'The Maiden of Sugadinti', 'tob-bloat': 'Pestilent Bloat',
  'tob-nylocas': 'Nylocas Vasilias (melee)', 'tob-sotetseg': 'Sotetseg', 'tob-xarpus': 'Xarpus (phase 1)', 'tob-verzik': 'Verzik Vitur',
  'tfa-logo': 'The Fractured Archive logo', 'tfa-guardian': 'Archive Guardian', 'tfa-bork': 'Bork', 'tfa-smorks': 'The Smorks',
  'tfa-moia': 'Moia', 'tfa-xarth': 'Xarth', 'tfa-ocellus': 'Ocellus',
  // Guesses, going by how the wiki names Xarpus: a phase with no picture of its own is listed as not found
  'tfa-ocellus-p1': 'Ocellus (phase 1)', 'tfa-ocellus-p2': 'Ocellus (phase 2)', 'tfa-ocellus-p3': 'Ocellus (phase 3)', 'tfa-ocellus-p4': 'Ocellus (phase 4)',
  'spell-ice-barrage': 'Ice Barrage', 'spell-death-charge': 'Death Charge', 'spell-undead-grasp': 'Undead Grasp',
};
// Each weapon has a small inventory icon and a large "detail" render
const WEAPONS = ['Twisted bow', 'Toxic blowpipe', 'Scythe of Vitur', 'Zaryte crossbow', 'Dragon claws', 'Elder maul',
  'Crystal halberd', 'Bandos godsword', "Dinh's bulwark", 'Tonalztics of Ralos', 'Eye of Ayak', "Tumeken's shadow",
  'Volatile Nightmare staff', 'Venator bow', 'Crimson kisten', 'Obligator', 'Ascension crossbows', 'Black chinchompa',
  "Inquisitor's mace", 'Soulreaper axe', 'Emberlight', 'Abyssal bludgeon', 'Zamorakian hasta'];
for (const w of WEAPONS) {
  const id = 'item-' + w.toLowerCase().replace(/'/g, '').replace(/ /g, '-');
  ART[id] = w;
  ART[id + '-detail'] = w + ' detail';
}

mkdirSync(OUT, { recursive: true });
const missing = [];
let saved = 0, had = 0;
for (const [id, title] of Object.entries(ART)) {
  const file = new URL(id + '.png', OUT);
  if (existsSync(file)) { had++; continue; }
  const name = title.replace(/ /g, '_') + '.png';
  try {
    const r = await fetch(SITE + encodeURIComponent(name), { headers: { 'User-Agent': 'raid-guide-image-fetch/1.0' } });
    if (r.status === 403 || r.status === 429) { console.log(`The wiki refused (${r.status}). Stopping - try again later or save by hand.`); process.exitCode = 1; break; }
    if (!r.ok || !(r.headers.get('content-type') || '').startsWith('image/')) throw new Error('HTTP ' + r.status);
    writeFileSync(file, Buffer.from(await r.arrayBuffer()));
    saved++; console.log('saved  ' + id);
  } catch (e) { missing.push(`${id}.png   (wiki file "${name}": ${e.message})`); }
  await new Promise(ok => setTimeout(ok, 1000));
}
console.log(`\n${saved} saved, ${had} already there, ${missing.length} not found`);
for (const m of missing) console.log('  ' + m);
