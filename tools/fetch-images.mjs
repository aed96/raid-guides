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

// A list means: try these wiki names in order and keep the first that exists
const ART = {
  'tob-logo': 'Theatre of Blood logo', 'tob-maiden': 'The Maiden of Sugadinti', 'tob-bloat': 'Pestilent Bloat',
  'tob-nylocas': 'Nylocas Vasilias (melee)', 'tob-sotetseg': 'Sotetseg', 'tob-xarpus': 'Xarpus (phase 1)', 'tob-verzik': 'Verzik Vitur',
  'tfa-logo': 'The Fractured Archive logo', 'tfa-guardian': 'Archive Guardian', 'tfa-bork': 'Bork', 'tfa-smorks': 'The Smorks',
  'tfa-moia': 'Moia', 'tfa-xarth': 'Xarth', 'tfa-ocellus': 'Ocellus',
  // Chambers of Xeric: one per room, named after the room's id
  'cox-logo': ['Chambers of Xeric logo', 'Chambers of Xeric (logo)'], 'cox-tekton': ['Tekton', 'Tekton (enraged)'],
  'cox-crabs': ['Jewelled Crab', 'Jewelled Crab (red)', 'Jewelled Crab (white)'], 'cox-icedemon': ['Ice demon', 'Ice demon (Chambers of Xeric)'],
  'cox-shamans': ['Lizardman shaman (Chambers of Xeric)', 'Lizardman shaman'],
  'cox-vanguards': ['Vanguard (melee)', 'Vanguard (Melee)', 'Vanguard', 'Vanguard (Chambers of Xeric)'],
  'cox-thieving': ['Corrupted scavenger', 'Corrupted scavenger (awake)', 'Corrupted scavenger (hungry)'],
  'cox-vespula': ['Vespula', 'Vespula (flying)', 'Vespula (airborne)'], 'cox-tightrope': ['Deathly mage', 'Deathly ranger'],
  'cox-guardians': ['Guardian (Chambers of Xeric)', 'Guardian (Chambers of Xeric) (1)', 'Guardian (raids)'],
  'cox-vasa': 'Vasa Nistirio', 'cox-mystics': ['Skeletal Mystic', 'Skeletal Mystic (male)', 'Skeletal Mystic (1)'],
  'cox-muttadiles': ['Muttadile (large)', 'Muttadile (Large)', 'Muttadile'], 'cox-olm': 'Great Olm',
  // Ocellus P2 and P3 (P4 looks the same) were saved by hand as tfa-ocellus-p2.png and -p3.png
  'spell-ice-barrage': 'Ice Barrage', 'spell-death-charge': 'Death Charge', 'spell-undead-grasp': 'Undead Grasp',
  'spell-thrall': 'Resurrect Greater Ghost', 'spell-melee-thrall': 'Resurrect Greater Zombie',
  'spell-telegrab': 'Telekinetic Grab', 'spell-entangle': 'Entangle',
  // Supplies: the small inventory icon only
  'item-overload': ['Overload (+)(4)', 'Overload(+)(4)'], 'item-revitalisation': ['Revitalisation (+)(4)', 'Revitalisation(+)(4)'],
  'item-prayer-enhance': ['Prayer enhance (+)(4)', 'Prayer enhance(+)(4)'], 'item-xerics-aid': ["Xeric's aid (+)(4)", "Xeric's aid(+)(4)"],
  'item-surge-potion': ['Surge potion(4)', 'Surge potion (4)'], 'item-law-rune': 'Law rune', 'item-lockpick': 'Lockpick',
};
// Each weapon has a small inventory icon and a large "detail" render
const WEAPONS = ['Twisted bow', 'Toxic blowpipe', 'Scythe of Vitur', 'Zaryte crossbow', 'Dragon claws', 'Elder maul',
  'Crystal halberd', 'Bandos godsword', "Dinh's bulwark", 'Tonalztics of Ralos', 'Eye of Ayak', "Zorya's tome", "Tumeken's shadow",
  'Volatile Nightmare staff', 'Venator bow', 'Crimson kisten', 'Obligator', 'Ascension crossbows', 'Black chinchompa',
  "Inquisitor's mace", 'Soulreaper axe', 'Emberlight', 'Abyssal bludgeon', 'Zamorakian hasta',
  'Zamorak godsword', 'Harmonised Nightmare staff', 'Avernic defender', 'Lightbearer', 'Ultor ring', 'Salve amulet(ei)'];
for (const w of WEAPONS) {
  const id = 'item-' + w.toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
  ART[id] = w;
  ART[id + '-detail'] = w + ' detail';
}

mkdirSync(OUT, { recursive: true });
const missing = [];
let saved = 0, had = 0;
let refused = false;
for (const [id, titles] of Object.entries(ART)) {
  if (refused) break;
  const file = new URL(id + '.png', OUT);
  if (existsSync(file)) { had++; continue; }
  const tried = [];
  let ok = false;
  for (const title of [].concat(titles)) {
    const name = title.replace(/ /g, '_') + '.png';
    try {
      const r = await fetch(SITE + encodeURIComponent(name), { headers: { 'User-Agent': 'raid-guide-image-fetch/1.0' } });
      if (r.status === 403 || r.status === 429) { console.log(`The wiki refused (${r.status}). Stopping - try again later or save by hand.`); process.exitCode = 1; refused = true; break; }
      if (!r.ok || !(r.headers.get('content-type') || '').startsWith('image/')) throw new Error('HTTP ' + r.status);
      writeFileSync(file, Buffer.from(await r.arrayBuffer()));
      saved++; ok = true; console.log('saved  ' + id);
    } catch (e) { tried.push(`"${name}": ${e.message}`); }
    await new Promise(done => setTimeout(done, 1000));
    if (ok) break;
  }
  if (!ok && !refused) missing.push(`${id}.png   (wiki file ${tried.join(', ')})`);
}
console.log(`\n${saved} saved, ${had} already there, ${missing.length} not found`);
for (const m of missing) console.log('  ' + m);
